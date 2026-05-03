'use client';

import { useState, useEffect, use } from 'react';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ShieldAlert, Clock, AlertCircle } from 'lucide-react';
import { checkAndSanitizeInput } from '@/security/xss';
import { useLiveBidding } from '@/hooks/useLiveBidding';
import { useToast } from '@/store/useToast';
import { ClientDate } from '@/components/ui/ClientDate';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

export default function AuctionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  
  const { items, currentUser, placeBid, xssVulnerableMode, addSecurityLog } = useStore();
  const { addToast } = useToast();
  const item = items.find(i => i.id === id);
  
  // Enable live bidding specifically for this item
  useLiveBidding(true);

  const [bidAmount, setBidAmount] = useState<string>('');
  const [question, setQuestion] = useState<string>('');
  const [questionsList, setQuestionsList] = useState<{ id: number; text: string }[]>([]);
  const [bidError, setBidError] = useState<string | null>(null);

  if (!item) {
    return <div className="container mx-auto p-8 text-center">Item not found</div>;
  }

  const handlePlaceBid = () => {
    if (!currentUser) {
      setBidError('You must be logged in to place a bid.');
      return;
    }
    
    const amount = parseFloat(bidAmount);
    if (isNaN(amount) || amount <= item.currentBid) {
      setBidError('Invalid or suspicious input detected. Bid must be higher than current bid.');
      addToast({
        title: 'Bid Rejected',
        description: 'Invalid or suspicious input detected.',
        type: 'destructive'
      });
      // The store also logs this as a suspicious bid if it fails validation
      placeBid(item.id, amount, currentUser.id);
      return;
    }

    const success = placeBid(item.id, amount, currentUser.id);
    if (success) {
      addToast({
        title: 'Success',
        description: 'Bid placed successfully.',
        type: 'success'
      });
      setBidAmount('');
      setBidError(null);
    }
  };

  const handlePostQuestion = () => {
    if (!question.trim()) return;

    // Simulate XSS vulnerability check
    const processedQuestion = checkAndSanitizeInput(question, `Item Q&A (${item.id})`);
    
    if (processedQuestion.detected && !xssVulnerableMode) {
      addToast({
        title: 'Security Alert',
        description: 'Potential XSS attempt blocked and sanitized.',
        type: 'warning'
      });
    }

    setQuestionsList(prev => [...prev, { id: Date.now(), text: processedQuestion.value }]);
    setQuestion('');
  };

  const injectSampleXSS = () => {
    setQuestion('<img src="x" onerror="alert(\'XSS\')">');
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Column: Image & Details */}
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden bg-muted border border-border aspect-[4/3] flex">
            <ImageWithFallback 
              src={item.imageUrl} 
              alt={item.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-3xl font-bold">{item.title}</h1>
            <div className="flex flex-wrap gap-2">
              <Badge>{item.category}</Badge>
              <Badge variant="outline">Item #{item.id.split('_')[1]}</Badge>
            </div>
            <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {item.description}
            </p>
          </div>
          
          {/* XSS Simulation Area */}
          <Card className="border-warning/50 bg-warning/5">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <ShieldAlert className={xssVulnerableMode ? "text-destructive" : "text-success"} />
                <h3 className="text-lg font-semibold">Public Questions (XSS Demo)</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Try injecting HTML/JS here. e.g., <code>&lt;img src="x" onerror="alert('XSS')"&gt;</code>. 
                Watch how the application responds based on the Safe/Vulnerable mode toggle in the Navbar.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                  value={question} 
                  onChange={e => setQuestion(e.target.value)} 
                  placeholder="Ask a question about this item..." 
                />
                <div className="flex gap-2">
                  <Button onClick={handlePostQuestion}>Post</Button>
                  <Button variant="outline" onClick={injectSampleXSS} title="Inject Sample XSS Payload">
                    Inject Sample XSS
                  </Button>
                </div>
              </div>
              
              <div className="space-y-3 mt-6">
                {questionsList.map(q => {
                  const isPayload = q.text.includes('<img') || q.text.includes('<script');
                  
                  return (
                    <div key={q.id} className="p-3 bg-card rounded-md border border-border text-sm flex flex-col gap-1">
                      <div>
                        <span className="font-semibold mr-2">User:</span>
                        {/* Simulation logic - do not actually execute */}
                        <span>
                          {xssVulnerableMode && isPayload 
                            ? q.text 
                            : <span dangerouslySetInnerHTML={{ __html: q.text }} />}
                        </span>
                      </div>
                      {/* Visual feedback if sanitized */}
                      {q.text.includes('&lt;') && !xssVulnerableMode && (
                        <div className="text-xs text-warning mt-1 bg-warning/10 p-1 rounded border border-warning/20">
                          <span>⚠️ XSS attempt blocked. Sanitized input rendered above.</span>
                        </div>
                      )}
                      {xssVulnerableMode && isPayload && (
                        <div className="text-xs text-destructive mt-1 bg-destructive/10 p-2 rounded border border-destructive/20 shadow-sm animate-pulse">
                          <span className="font-bold flex items-center gap-1">
                            <ShieldAlert className="w-4 h-4" />
                            This payload would execute in a vulnerable system!
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Bidding Interface */}
        <div className="space-y-6">
          <Card className="sticky top-24">
            <CardContent className="p-6 md:p-8 space-y-8">
              
              {/* Current Bid Status */}
              <div className="flex flex-col items-center justify-center p-6 bg-muted/50 rounded-xl border border-border/50">
                <span className="text-sm text-muted-foreground uppercase tracking-wider font-semibold mb-2">Current Bid</span>
                <span className="text-5xl font-bold">₹{item.currentBid.toLocaleString('en-IN')}</span>
                
                <div className="flex items-center gap-2 mt-4 text-sm font-medium">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>Ends at <ClientDate dateString={item.endTime} /></span>
                </div>
              </div>

              {/* Bidding Input */}
              <div className="space-y-4">
                <label className="text-sm font-medium block">Place your bid</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-2 text-muted-foreground">₹</span>
                    <Input 
                      type="number" 
                      className="pl-7" 
                      placeholder={(item.currentBid + 1000).toString()}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(e.target.value)}
                    />
                  </div>
                  <Button size="lg" onClick={handlePlaceBid}>Bid Now</Button>
                </div>
                {bidError && (
                  <div className="flex items-center gap-2 text-destructive text-sm mt-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>{bidError}</span>
                  </div>
                )}
              </div>

              {/* Bid History (Timeline) */}
              <div className="pt-6 border-t border-border">
                <h3 className="font-semibold mb-4">Bid History</h3>
                <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                  {item.bids.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">No bids yet. Be the first!</p>
                  ) : (
                    item.bids.map((bid, idx) => (
                      <div key={bid.id} className="flex justify-between items-center text-sm p-2 rounded hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <span className="text-muted-foreground w-6 text-right">#{item.bids.length - idx}</span>
                          <span className="font-medium">₹{bid.amount.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-xs text-muted-foreground">
                            <ClientDate dateString={bid.timestamp} format="time" />
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              
            </CardContent>
          </Card>
        </div>
        
      </div>
    </div>
  );
}
