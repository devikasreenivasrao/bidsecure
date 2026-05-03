import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Item, User, Bid, SecurityLog, SecurityEventType, Session } from '@/types';
import { mockItems, mockUsers } from '@/lib/mockData';

interface StoreState {
  currentUser: User | null;
  session: Session | null;
  items: Item[];
  bids: Bid[];
  securityLogs: SecurityLog[];
  xssVulnerableMode: boolean;
  
  // Actions
  login: (email: string, password?: string) => boolean;
  logout: () => void;
  checkSession: () => void;
  placeBid: (itemId: string, amount: number, userId: string) => boolean;
  addSecurityLog: (
    type: SecurityEventType, 
    message: string, 
    options?: { details?: any, input?: string, mode?: 'safe' | 'vulnerable', severity?: 'low' | 'medium' | 'high' }
  ) => void;
  toggleXssMode: () => void;
  addItem: (item: Item) => void;
  approveItem: (itemId: string) => void;
  deleteItem: (itemId: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      session: null,
      items: mockItems,
      bids: mockItems.flatMap(i => i.bids),
      securityLogs: [],
      xssVulnerableMode: false,

      login: (email: string, password?: string) => {
        const user = mockUsers.find(u => u.email === email && u.password === password);
        if (user) {
          const newSession: Session = {
            email: user.email,
            role: user.role,
            token: `mock-jwt-${Date.now()}-${Math.random().toString(36).substring(2)}`,
            expiresAt: Date.now() + 1000 * 60 * 60 * 2, // 2 hours
          };
          set({ currentUser: user, session: newSession });
          return true;
        }
        
        get().addSecurityLog('FAILED_LOGIN', `Failed login attempt for email: ${email}`, { severity: 'medium' });
        return false;
      },

      logout: () => {
        set({ currentUser: null, session: null });
      },

      checkSession: () => {
        const { session } = get();
        if (session && session.expiresAt < Date.now()) {
          set({ currentUser: null, session: null });
        }
      },

      placeBid: (itemId: string, amount: number, userId: string) => {
        const items = get().items;
        const item = items.find(i => i.id === itemId);
        
        if (!item) return false;
        
        // Validation check
        if (amount <= item.currentBid) {
           get().addSecurityLog('SUSPICIOUS_BID', `Invalid bid amount: ${amount} on item ${itemId} (current: ${item.currentBid})`, { 
             details: { userId },
             severity: 'low'
           });
           return false;
        }

        const newBid: Bid = {
          id: `bid_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          itemId,
          userId,
          amount,
          timestamp: new Date().toISOString(),
        };

        set(state => ({
          bids: [...state.bids, newBid],
          items: state.items.map(i => 
            i.id === itemId 
              ? { ...i, currentBid: amount, bids: [newBid, ...i.bids] } 
              : i
          )
        }));

        return true;
      },

      addSecurityLog: (type, message, options) => {
        const log: SecurityLog = {
          id: `log_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          type,
          message,
          timestamp: new Date().toISOString(),
          details: options?.details,
          input: options?.input,
          mode: options?.mode,
          severity: options?.severity || 'low',
        };
        set(state => ({
          securityLogs: [log, ...state.securityLogs].slice(0, 100) // Keep last 100 logs
        }));
      },

      toggleXssMode: () => {
        set(state => ({ xssVulnerableMode: !state.xssVulnerableMode }));
      },

      addItem: (item) => {
        set(state => ({
          items: [item, ...state.items]
        }));
      },

      approveItem: (itemId) => {
         set(state => ({
           items: state.items.map(i => i.id === itemId ? { ...i, status: 'ACTIVE' } : i)
         }));
      },

      deleteItem: (itemId) => {
         set(state => ({
           items: state.items.filter(i => i.id !== itemId),
           bids: state.bids.filter(b => b.itemId !== itemId)
         }));
      }
    }),
    {
      name: 'secure-auction-storage',
      storage: createJSONStorage(() => localStorage),
      version: 2, // Bump version to force re-hydration of new mock items
      migrate: (persistedState: any, version: number) => {
        if (version < 2) {
          // If migrating from version 0 (no version specified previously), reset items to mockItems to load the new ones
          return {
            ...persistedState,
            items: mockItems,
            bids: mockItems.flatMap(i => i.bids),
          };
        }
        return persistedState;
      }
    }
  )
);
