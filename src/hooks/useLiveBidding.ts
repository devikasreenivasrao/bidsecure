import { useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { mockUsers } from '@/lib/mockData';
import { useToast } from '@/store/useToast';

export const useLiveBidding = (isActive: boolean = true) => {
  const { items, bids, placeBid, currentUser } = useStore();
  const { addToast } = useToast();

  useEffect(() => {
    if (!isActive) return;

    // Simulate a random bot placing a bid every 10-30 seconds on a random active item
    const intervalId = setInterval(() => {
      const activeItems = items.filter(item => item.status === 'ACTIVE' && new Date(item.endTime) > new Date());
      
      if (activeItems.length > 0) {
        // Pick a random item
        const randomItem = activeItems[Math.floor(Math.random() * activeItems.length)];
        
        // Find the bot user
        const botUser = mockUsers.find(u => u.id === 'bot_1');
        
        if (botUser && randomItem) {
          // Check if current user is highest bidder
          const isCurrentUserHighest = randomItem.bids.length > 0 && 
            currentUser && 
            randomItem.bids[0].userId === currentUser.id;

          // Increment the bid by a random amount between 1000 and 10000
          const increment = Math.floor(Math.random() * 9000) + 1000;
          const newBidAmount = randomItem.currentBid + increment;
          
          const success = placeBid(randomItem.id, newBidAmount, botUser.id);
          
          if (success && isCurrentUserHighest) {
            addToast({
              title: 'Outbid Alert',
              description: `Someone just placed a higher bid on ${randomItem.title}!`,
              type: 'warning'
            });
          }
        }
      }
    }, Math.floor(Math.random() * 20000) + 10000); // 10s to 30s

    return () => clearInterval(intervalId);
  }, [isActive, items, placeBid, currentUser, addToast]);
};
