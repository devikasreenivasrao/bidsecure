'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { RestrictedAccess } from '@/components/auth/RestrictedAccess';
import { ClientDate } from '@/components/ui/ClientDate';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

export default function AdminPage() {
  const router = useRouter();
  const { currentUser, items, approveItem, deleteItem, checkSession } = useStore();

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  if (!currentUser || currentUser.role !== 'ADMIN') {
    return <RestrictedAccess />;
  }

  const pendingItems = items.filter(i => i.status === 'PENDING_APPROVAL');
  const activeItems = items.filter(i => i.status === 'ACTIVE');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage platform inventory and approvals.</p>
        </div>
        <Badge variant="default" className="text-sm px-3 py-1">Admin Access</Badge>
      </div>

      <div className="space-y-8">
        
        {/* Pending Approvals */}
        <Card className="border-warning/50">
          <CardHeader>
            <CardTitle>Pending Approvals</CardTitle>
            <CardDescription>Review and approve new items submitted by users.</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingItems.length === 0 ? (
              <p className="text-sm text-muted-foreground">No pending items.</p>
            ) : (
              <div className="space-y-4">
                {pendingItems.map(item => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-muted/50 rounded-lg border border-border">
                    <div className="flex items-center gap-4 mb-4 sm:mb-0">
                      <div className="w-16 h-16 rounded bg-card overflow-hidden flex">
                        <ImageWithFallback src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{item.title}</h4>
                        <div className="text-sm text-muted-foreground flex gap-2">
                          <span>Start: ₹{item.startingPrice.toLocaleString('en-IN')}</span>
                          <span>•</span>
                          <span>Category: {item.category}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="default"
                        className="bg-success hover:bg-success/90"
                        onClick={() => approveItem(item.id)}
                      >
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => deleteItem(item.id)}
                      >
                        <XCircle className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Inventory */}
        <Card>
          <CardHeader>
            <CardTitle>Active Inventory Management</CardTitle>
            <CardDescription>Manage currently active auctions.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                 <thead className="text-xs text-muted-foreground uppercase bg-muted/50">
                   <tr>
                     <th className="px-4 py-3 rounded-tl-lg">Item ID</th>
                     <th className="px-4 py-3">Title</th>
                     <th className="px-4 py-3">Current Bid</th>
                     <th className="px-4 py-3">End Time</th>
                     <th className="px-4 py-3 text-right rounded-tr-lg">Actions</th>
                   </tr>
                 </thead>
                 <tbody>
                   {activeItems.map(item => (
                     <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/20">
                       <td className="px-4 py-3 font-mono text-xs">{item.id}</td>
                       <td className="px-4 py-3 font-medium">{item.title}</td>
                       <td className="px-4 py-3">₹{item.currentBid.toLocaleString('en-IN')}</td>
                       <td className="px-4 py-3"><ClientDate dateString={item.endTime} /></td>
                       <td className="px-4 py-3 text-right">
                         <Button 
                           variant="ghost" 
                           size="icon" 
                           className="text-destructive hover:text-destructive hover:bg-destructive/10"
                           onClick={() => deleteItem(item.id)}
                           title="Remove Item"
                         >
                           <Trash2 className="w-4 h-4" />
                         </Button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
