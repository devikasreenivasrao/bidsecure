'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { useToast } from '@/store/useToast';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { RestrictedAccess } from '@/components/auth/RestrictedAccess';
import { checkAndSanitizeInput } from '@/security/xss';
import { Item } from '@/types';

export default function CreateAuctionPage() {
  const router = useRouter();
  const { currentUser, addItem, xssVulnerableMode, addSecurityLog } = useStore();
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startingPrice: '',
    category: 'Electronics',
    durationHours: '24',
    imageUrl: ''
  });

  if (!currentUser) {
    return <RestrictedAccess />;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 0. Validate strings
    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) {
      addToast({
        title: 'Validation Error',
        description: 'Title cannot be empty.',
        type: 'destructive'
      });
      return;
    }

    const trimmedDesc = formData.description.trim();
    if (!trimmedDesc) {
      addToast({
        title: 'Validation Error',
        description: 'Description cannot be empty.',
        type: 'destructive'
      });
      return;
    }

    // 1. Validate numbers
    const startingPrice = parseFloat(formData.startingPrice);
    if (isNaN(startingPrice) || startingPrice < 0) {
      addToast({
        title: 'Validation Error',
        description: 'Starting price must be a valid positive number.',
        type: 'destructive'
      });
      return;
    }

    if (startingPrice > 1000000000) {
      addToast({
        title: 'Validation Error',
        description: 'Starting price is unrealistically large. Please contact support for high-value items.',
        type: 'destructive'
      });
      return;
    }

    const duration = parseInt(formData.durationHours);
    if (isNaN(duration) || duration < 1 || duration > 720) {
      addToast({
        title: 'Validation Error',
        description: 'Duration must be between 1 and 720 hours (30 days).',
        type: 'destructive'
      });
      return;
    }

    if (formData.imageUrl) {
      try {
        const url = new URL(formData.imageUrl);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
          throw new Error('Invalid protocol');
        }
      } catch (e) {
        addToast({
          title: 'Validation Error',
          description: 'Please provide a valid image URL starting with http:// or https://.',
          type: 'destructive'
        });
        return;
      }
    }

    // 2. Validate strings and simulate XSS checks
    const sanitizedTitle = checkAndSanitizeInput(formData.title, 'Auction Creation (Title)');
    const sanitizedDesc = checkAndSanitizeInput(formData.description, 'Auction Creation (Description)');
    const sanitizedImg = checkAndSanitizeInput(formData.imageUrl, 'Auction Creation (Image)');

    // Log malicious attempts if detected
    const isMalicious = sanitizedTitle.detected || sanitizedDesc.detected || sanitizedImg.detected;
    
    if (isMalicious && !xssVulnerableMode) {
       addToast({
         title: 'Security Alert',
         description: 'Malicious payload detected and sanitized. Event logged.',
         type: 'warning'
       });
    } else if (isMalicious && xssVulnerableMode) {
       addToast({
         title: 'Vulnerable Mode Warning',
         description: 'Malicious payload saved without sanitization!',
         type: 'destructive'
       });
    }

    // 3. Create Item object
    const finalTitle = xssVulnerableMode ? formData.title : sanitizedTitle.value;
    const finalDesc = xssVulnerableMode ? formData.description : sanitizedDesc.value;
    const finalImg = xssVulnerableMode ? formData.imageUrl : sanitizedImg.value;

    const newItem: Item = {
      id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: finalTitle,
      description: finalDesc,
      startingPrice,
      currentBid: startingPrice,
      category: formData.category,
      imageUrl: finalImg || 'https://images.unsplash.com/photo-1580522154071-c6ca47a859ad', // Placeholder
      endTime: new Date(Date.now() + duration * 60 * 60 * 1000).toISOString(),
      sellerId: currentUser.id,
      status: 'ACTIVE',
      bids: []
    };

    // 4. Save
    addItem(newItem);
    
    addToast({
      title: 'Success',
      description: 'Auction created successfully.',
      type: 'success'
    });

    router.push('/dashboard');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Create New Auction</CardTitle>
          <CardDescription>Fill out the details below to list your item on BidSecure.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Title *</label>
              <Input 
                required 
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Vintage Rolex Submariner"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description *</label>
              <textarea 
                required 
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Detailed description of the item..."
                className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Starting Price (₹) *</label>
                <Input 
                  required 
                  type="number" 
                  step="0.01"
                  min="0"
                  max="1000000000"
                  name="startingPrice"
                  value={formData.startingPrice}
                  onChange={handleChange}
                  placeholder="0.00"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Category *</label>
                <select 
                  required
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Art">Art</option>
                  <option value="Vehicles">Vehicles</option>
                  <option value="Collectibles">Collectibles</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Duration (Hours) *</label>
                <Input 
                  required 
                  type="number" 
                  min="1"
                  max="720"
                  name="durationHours"
                  value={formData.durationHours}
                  onChange={handleChange}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Image URL</label>
                <Input 
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-2">
               <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
               <Button type="submit">Create Listing</Button>
            </div>
            
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
