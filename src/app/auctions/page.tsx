'use client';

import { useState, useMemo } from 'react';
import { useStore } from '@/store/useStore';
import { mockCategories } from '@/lib/mockData';
import { AuctionCard } from '@/components/auction/AuctionCard';
import { Input } from '@/components/ui/Input';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function AuctionsPage() {
  const { items } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('ending_soon');

  // Filter and sort items
  const filteredAndSortedItems = useMemo(() => {
    let result = items.filter(item => item.status === 'ACTIVE');

    // Apply category filter
    if (selectedCategory !== 'All') {
      result = result.filter(item => item.category === selectedCategory);
    }

    // Apply search filter (XSS safe check here is basic since it's just searching local state, but we could simulate it)
    if (searchQuery.trim() !== '') {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        item => 
          item.title.toLowerCase().includes(lowerQuery) || 
          item.description.toLowerCase().includes(lowerQuery)
      );
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'ending_soon':
          return new Date(a.endTime).getTime() - new Date(b.endTime).getTime();
        case 'price_low_high':
          return a.currentBid - b.currentBid;
        case 'price_high_low':
          return b.currentBid - a.currentBid;
        case 'newest':
          return new Date(b.id.replace('item_', '')).getTime() - new Date(a.id.replace('item_', '')).getTime(); // Rough newest check based on ID for mock data
        default:
          return 0;
      }
    });

    return result;
  }, [items, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Explore Auctions</h1>
          <p className="text-muted-foreground">Discover and bid on unique items securely.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
          <div className="bg-card rounded-xl border border-border p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4 text-lg font-semibold">
              <SlidersHorizontal className="w-5 h-5" />
              <span>Filters</span>
            </div>

            <div className="space-y-4">
              {/* Search */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">Search</label>
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search items..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">Categories</label>
                <div className="space-y-1.5">
                  {mockCategories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left px-2 py-1.5 text-sm rounded-md transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="text-sm font-medium mb-1.5 block">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full h-9 rounded-md border border-border bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="ending_soon">Ending Soon</option>
                  <option value="price_low_high">Price: Low to High</option>
                  <option value="price_high_low">Price: High to Low</option>
                  <option value="newest">Newest Listed</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="flex-1">
          {filteredAndSortedItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedItems.map((item) => (
                <AuctionCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-card rounded-xl border border-border border-dashed">
              <Search className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No items found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or search query.</p>
              <Button variant="outline" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
