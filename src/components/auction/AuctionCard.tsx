import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Item } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

interface AuctionCardProps {
  item: Item;
}

export function AuctionCard({ item }: AuctionCardProps) {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isEndingSoon, setIsEndingSoon] = useState(false);
  const [prevBid, setPrevBid] = useState(item.currentBid);
  const [isBlinking, setIsBlinking] = useState(false);

  // Handle bid animation
  useEffect(() => {
    if (item.currentBid > prevBid) {
      setIsBlinking(true);
      setPrevBid(item.currentBid);
      const timer = setTimeout(() => setIsBlinking(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [item.currentBid, prevBid]);

  // Countdown timer
  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(item.endTime) - +new Date();
      let timeLeftStr = "";

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        if (days > 0) timeLeftStr += `${days}d `;
        if (hours > 0 || days > 0) timeLeftStr += `${hours}h `;
        timeLeftStr += `${minutes}m ${seconds}s`;
        
        setIsEndingSoon(difference < 1000 * 60 * 60); // Less than 1 hour
      } else {
        timeLeftStr = "Auction Ended";
      }

      setTimeLeft(timeLeftStr);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [item.endTime]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden flex flex-col h-full bg-card hover:shadow-lg transition-shadow border border-border/50">
        <div className="relative h-48 w-full bg-muted overflow-hidden group flex">
          <ImageWithFallback
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <Badge variant="secondary" className="glass bg-black/40 text-white border-0">
              {item.category}
            </Badge>
            {isEndingSoon && (
              <Badge variant="destructive" className="animate-pulse">
                Ending Soon
              </Badge>
            )}
          </div>
        </div>
        
        <CardHeader className="p-4 pb-2">
          <h3 className="font-semibold text-lg line-clamp-1" title={item.title}>
            {item.title}
          </h3>
          <div className="flex items-center text-sm text-muted-foreground gap-1.5 pt-1">
            <Clock className="w-4 h-4" />
            <span className={isEndingSoon ? "text-destructive font-medium" : ""}>
              {timeLeft}
            </span>
          </div>
        </CardHeader>
        
        <CardContent className="p-4 pt-0 flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
            {item.description}
          </p>
        </CardContent>
        
        <CardFooter className="p-4 border-t border-border/50 bg-muted/20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Current Bid</span>
            <motion.span 
              className={`text-xl font-bold ${isBlinking ? 'text-success' : 'text-foreground'}`}
              animate={{ scale: isBlinking ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              ₹{item.currentBid.toLocaleString('en-IN')}
            </motion.span>
          </div>
          <Link href={`/auctions/${item.id}`} passHref>
            <Button variant="default">Place Bid</Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
