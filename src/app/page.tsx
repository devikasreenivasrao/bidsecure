'use client';

import { useStore } from '@/store/useStore';
import { useLiveBidding } from '@/hooks/useLiveBidding';
import { AuctionCard } from '@/components/auction/AuctionCard';
import { Button } from '@/components/ui/Button';
import { Shield, ArrowRight, Activity, Lock } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  const { items } = useStore();
  
  // Activate live bidding simulation on the homepage
  useLiveBidding(true);

  const activeItems = items.filter(
    item => item.status === 'ACTIVE' && new Date(item.endTime) > new Date()
  ).slice(0, 3); // Show top 3

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 -z-10 bg-background">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-success/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-8 flex flex-col items-center"
        >
          <div className="inline-flex items-center rounded-full border border-border bg-muted/50 px-3 py-1 text-sm text-muted-foreground backdrop-blur-sm">
            <Shield className="mr-2 h-4 w-4 text-primary" />
            <span>Secure Real-Time Platform Simulation</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
            Bid Smart. <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/60">Bid Secure.</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl">
            Experience the future of online auctions. Our platform combines high-performance real-time bidding with simulated enterprise-grade security features.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link href="/auctions" passHref>
              <Button size="lg" className="h-12 px-8 text-base group">
                Explore Auctions
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/security" passHref>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                View Security Logs
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-2xl border border-border shadow-sm">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Real-Time Bidding</h3>
              <p className="text-muted-foreground text-sm">Experience split-second updates as simulated bots and users place bids.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-2xl border border-border shadow-sm">
              <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-success" />
              </div>
              <h3 className="text-lg font-semibold mb-2">XSS Protection</h3>
              <p className="text-muted-foreground text-sm">Toggle vulnerable modes to see how malicious payloads are sanitized and blocked.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-card rounded-2xl border border-border shadow-sm">
              <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Security Auditing</h3>
              <p className="text-muted-foreground text-sm">Monitor simulated failed logins, suspicious bid amounts, and payment tokenization.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Auctions Section */}
      <section className="w-full py-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-destructive opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-destructive"></span>
              </span>
              Live Auctions
            </h2>
            <p className="text-muted-foreground">Don't miss out on these items ending soon.</p>
          </div>
          <Link href="/auctions" className="text-primary hover:underline text-sm font-medium hidden sm:block">
            View all items
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeItems.map((item) => (
            <AuctionCard key={item.id} item={item} />
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
          <Link href="/auctions">
            <Button variant="outline" className="w-full">View all items</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
