'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuctionCard } from '@/components/auction/AuctionCard';
import { CreditCard, ShieldCheck } from 'lucide-react';
import { simulatePaymentTokenization } from '@/security/payment';

export default function DashboardPage() {
  const router = useRouter();
  const { currentUser, items, bids } = useStore();
  const [activeTab, setActiveTab] = useState<'bids' | 'won' | 'listings' | 'payment'>('bids');
  
  const [cardNumber, setCardNumber] = useState('');
  const [cvc, setCvc] = useState('');
  const [paymentMsg, setPaymentMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    if (!currentUser) {
      router.push('/');
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  // Get items the user has bid on
  const userBidItemIds = Array.from(new Set(bids.filter(b => b.userId === currentUser.id).map(b => b.itemId)));
  const userBidItems = items.filter(i => userBidItemIds.includes(i.id) && i.status === 'ACTIVE');
  
  // Get items the user has won
  const wonItems = items.filter(i => 
    i.status === 'ENDED' && 
    i.bids.length > 0 && 
    i.bids[0].userId === currentUser.id
  );

  // Get items the user has listed
  const userListings = items.filter(i => i.sellerId === currentUser.id);

  const handleAddPaymentMethod = (e: React.FormEvent) => {
    e.preventDefault();
    const token = simulatePaymentTokenization(cardNumber, cvc);
    
    if (token) {
      setPaymentMsg({ type: 'success', text: `Payment method securely tokenized. Token: ${token}` });
      setCardNumber('');
      setCvc('');
    } else {
      setPaymentMsg({ type: 'error', text: 'Invalid card details. This attempt has been logged.' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Dashboard</h1>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 space-y-2">
          <Button 
            variant={activeTab === 'bids' ? 'default' : 'ghost'} 
            className="w-full justify-start"
            onClick={() => setActiveTab('bids')}
          >
            Active Bids
          </Button>
          <Button 
            variant={activeTab === 'won' ? 'default' : 'ghost'} 
            className="w-full justify-start"
            onClick={() => setActiveTab('won')}
          >
            Won Auctions
          </Button>
          <Button 
            variant={activeTab === 'listings' ? 'default' : 'ghost'} 
            className="w-full justify-start"
            onClick={() => setActiveTab('listings')}
          >
            My Listings
          </Button>
          <Button 
            variant={activeTab === 'payment' ? 'default' : 'ghost'} 
            className="w-full justify-start"
            onClick={() => setActiveTab('payment')}
          >
            Payment Methods
          </Button>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'bids' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">My Active Bids</h2>
              {userBidItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userBidItems.map(item => (
                    <AuctionCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">You don't have any active bids.</p>
              )}
            </div>
          )}

          {activeTab === 'won' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Won Auctions</h2>
              {wonItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wonItems.map(item => (
                    <AuctionCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">You haven't won any auctions yet.</p>
              )}
            </div>
          )}

          {activeTab === 'listings' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">My Listings</h2>
              {userListings.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userListings.map(item => (
                    <AuctionCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="text-center p-8 border border-dashed border-border rounded-lg">
                  <p className="text-muted-foreground mb-4">You haven't created any auctions yet.</p>
                  <Button onClick={() => router.push('/create')}>Create First Auction</Button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Payment Methods</h2>
              
              <Card className="max-w-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Add Payment Method
                  </CardTitle>
                  <CardDescription>
                    We never store raw card data. Your information is securely tokenized. (Simulation)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAddPaymentMethod} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Card Number</label>
                      <Input 
                        placeholder="1234 5678 9101 1121" 
                        value={cardNumber}
                        onChange={e => setCardNumber(e.target.value)}
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Expiry</label>
                        <Input placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">CVC</label>
                        <Input 
                          type="password" 
                          placeholder="***" 
                          value={cvc}
                          onChange={e => setCvc(e.target.value)}
                          maxLength={4}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full">Save Securely</Button>

                    {paymentMsg && (
                      <div className={`mt-4 p-3 rounded-md flex items-start gap-2 text-sm ${
                        paymentMsg.type === 'success' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
                      }`}>
                        {paymentMsg.type === 'success' && <ShieldCheck className="w-4 h-4 mt-0.5" />}
                        <span className="font-medium">{paymentMsg.text}</span>
                      </div>
                    )}
                  </form>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
