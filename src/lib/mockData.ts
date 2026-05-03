import { Item, User } from '@/types';
import { addDays, addHours, subMinutes } from 'date-fns';

export const mockUsers: User[] = [
  {
    id: 'user_1',
    name: 'Alice Smith',
    email: 'user@mail.com',
    password: '1234',
    role: 'USER',
    avatarUrl: 'https://i.pravatar.cc/150?u=alice',
  },
  {
    id: 'admin_1',
    name: 'Admin User',
    email: 'admin@auc.com',
    password: 'admin123',
    role: 'ADMIN',
    avatarUrl: 'https://i.pravatar.cc/150?u=admin',
  },
  {
    id: 'bot_1',
    name: 'BidBot 3000',
    email: 'bot1@example.com',
    password: 'bot',
    role: 'USER',
    avatarUrl: 'https://i.pravatar.cc/150?u=bot1',
  },
];

export const mockItems: Item[] = [
  {
    id: 'item_1',
    title: 'Vintage Leica M6 Camera',
    description: 'Pristine condition Leica M6. Fully functional, recently CLA\'d. Includes original leather strap and body cap.',
    imageUrl: 'https://images.unsplash.com/photo-1516961642265-531546e84af2?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    startingPrice: 200000,
    currentBid: 224000,
    endTime: addHours(new Date(), 4).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [
      {
        id: 'bid_1',
        itemId: 'item_1',
        userId: 'bot_1',
        amount: 224000,
        timestamp: subMinutes(new Date(), 15).toISOString(),
      }
    ],
  },
  {
    id: 'item_2',
    title: 'Mid-Century Modern Lounge Chair',
    description: 'Authentic Eames lounge chair and ottoman in walnut and black leather. Shows beautiful patina.',
    imageUrl: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80',
    category: 'Furniture',
    startingPrice: 280000,
    currentBid: 280000,
    endTime: addDays(new Date(), 2).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [],
  },
  {
    id: 'item_3',
    title: 'First Edition "Dune" by Frank Herbert',
    description: 'Rare first edition, first printing of Frank Herbert\'s Dune. Dust jacket is in good condition with minor edge wear.',
    imageUrl: 'https://images.unsplash.com/photo-1629196914169-70bd3524b071?auto=format&fit=crop&w=800&q=80',
    category: 'Collectibles',
    startingPrice: 64000,
    currentBid: 96000,
    endTime: addHours(new Date(), 1).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [
      {
        id: 'bid_2',
        itemId: 'item_3',
        userId: 'bot_1',
        amount: 96000,
        timestamp: subMinutes(new Date(), 5).toISOString(),
      }
    ],
  },
  {
    id: 'item_4',
    title: 'Custom Mechanical Keyboard',
    description: 'A fully custom built mechanical keyboard with Holy Panda switches and GMK keycaps. Unused.',
    imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    startingPrice: 24000,
    currentBid: 24000,
    endTime: addDays(new Date(), 5).toISOString(),
    sellerId: 'user_1',
    status: 'PENDING_APPROVAL',
    bids: [],
  },
  {
    id: 'item_5',
    title: 'Original 1965 Fender Stratocaster',
    description: 'A beautiful piece of music history. Sunburst finish, all original parts including the coveted "grey bobbin" pickups. Comes with original hardshell case.',
    imageUrl: 'https://images.unsplash.com/photo-1564186763535-ebb55ef5277f?auto=format&fit=crop&w=800&q=80',
    category: 'Collectibles',
    startingPrice: 960000,
    currentBid: 1160000,
    endTime: addDays(new Date(), 3).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [
      {
        id: 'bid_3',
        itemId: 'item_5',
        userId: 'bot_1',
        amount: 1160000,
        timestamp: subMinutes(new Date(), 45).toISOString(),
      }
    ],
  },
  {
    id: 'item_6',
    title: 'Sony PlayStation 5 Pro',
    description: 'Brand new, unopened Sony PlayStation 5 Pro console. Includes one DualSense Edge controller and standard accessories.',
    imageUrl: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=800&q=80',
    category: 'Electronics',
    startingPrice: 52000,
    currentBid: 56000,
    endTime: addHours(new Date(), 12).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [
      {
        id: 'bid_4',
        itemId: 'item_6',
        userId: 'bot_1',
        amount: 56000,
        timestamp: subMinutes(new Date(), 10).toISOString(),
      }
    ],
  },
  {
    id: 'item_7',
    title: 'Abstract Oil Painting "Urban Chaos"',
    description: 'Original abstract oil painting by renowned local artist. 48" x 60" canvas. Certificate of authenticity included.',
    imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=800&q=80',
    category: 'Art',
    startingPrice: 120000,
    currentBid: 120000,
    endTime: addDays(new Date(), 7).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [],
  },
  {
    id: 'item_8',
    title: '1969 Ford Mustang Mach 1',
    description: 'Fully restored 1969 Ford Mustang Mach 1. 351 Windsor V8 engine. Automatic transmission. Less than 1,000 miles since restoration.',
    imageUrl: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80',
    category: 'Vehicles',
    startingPrice: 3600000,
    currentBid: 4160000,
    endTime: addDays(new Date(), 14).toISOString(),
    sellerId: 'admin_1',
    status: 'ACTIVE',
    bids: [
      {
        id: 'bid_5',
        itemId: 'item_8',
        userId: 'bot_1',
        amount: 4160000,
        timestamp: subMinutes(new Date(), 120).toISOString(),
      }
    ],
  },
  {
    id: 'item_9',
    title: 'Rolex Daytona Cosmograph',
    description: 'Stainless steel Rolex Daytona with white dial (Panda). Includes original box, papers, and warranty card. Excellent condition.',
    imageUrl: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80',
    category: 'Fashion',
    startingPrice: 1600000,
    currentBid: 1800000,
    endTime: addDays(new Date(), 4).toISOString(),
    sellerId: 'user_1',
    status: 'ACTIVE',
    bids: [
      {
        id: 'bid_6',
        itemId: 'item_9',
        userId: 'bot_1',
        amount: 1800000,
        timestamp: subMinutes(new Date(), 30).toISOString(),
      }
    ],
  }
];

export const mockCategories = [
  'All',
  'Electronics',
  'Furniture',
  'Collectibles',
  'Art',
  'Vehicles'
];
