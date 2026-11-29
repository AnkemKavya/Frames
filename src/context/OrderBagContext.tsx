import React, { createContext, useContext, useState, useEffect } from 'react';
import type { OrderBagItem } from '../types';

interface OrderBagContextType {
  items: OrderBagItem[];
  addItem: (item: Omit<OrderBagItem, 'id' | 'addedAt'>) => OrderBagItem;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearBag: () => void;
  totalCount: number;
  subtotal: number;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  orderNotes: string;
  setOrderNotes: (notes: string) => void;
}

const OrderBagContext = createContext<OrderBagContextType | undefined>(undefined);

const STORAGE_KEY = 'frames_order_bag_v1';

export const OrderBagProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<OrderBagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse order bag from localStorage', e);
    }
    return [];
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  useEffect(() => {
    try {
      // Avoid writing giant base64 strings if storage is tight by gracefully catching
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      try {
        const compact = items.map((it) => ({
          ...it,
          thumbnail: it.thumbnail.startsWith('data:') ? '' : it.thumbnail
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
      } catch (e) {
        console.warn('Failed to persist compact order bag', e);
      }
    }
  }, [items]);

  const addItem = (newItem: Omit<OrderBagItem, 'id' | 'addedAt'>): OrderBagItem => {
    const id = `bag-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const complete: OrderBagItem = {
      ...newItem,
      id,
      addedAt: Date.now()
    };

    setItems((prev) => {
      // Merge identical uncustomized/matching option items cleanly
      const matchIndex = prev.findIndex(
        (existing) =>
          existing.productName === complete.productName &&
          existing.size === complete.size &&
          existing.frame === complete.frame &&
          existing.paperFinish === complete.paperFinish &&
          existing.splitPanels === complete.splitPanels &&
          existing.stickerStyle === complete.stickerStyle &&
          existing.layout === complete.layout &&
          existing.caption === complete.caption &&
          existing.uploadedImageId === complete.uploadedImageId &&
          existing.unitPrice === complete.unitPrice
      );

      if (matchIndex > -1) {
        const updated = [...prev];
        updated[matchIndex] = {
          ...updated[matchIndex],
          quantity: updated[matchIndex].quantity + complete.quantity
        };
        return updated;
      }

      return [complete, ...prev];
    });

    return complete;
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearBag = () => {
    setItems([]);
  };

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <OrderBagContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearBag,
        totalCount,
        subtotal,
        isBagOpen,
        openBag: () => setIsBagOpen(true),
        closeBag: () => setIsBagOpen(false),
        customerName,
        setCustomerName,
        orderNotes,
        setOrderNotes
      }}
    >
      {children}
    </OrderBagContext.Provider>
  );
};

export const useOrderBag = (): OrderBagContextType => {
  const context = useContext(OrderBagContext);
  if (!context) {
    throw new Error('useOrderBag must be used within an OrderBagProvider');
  }
  return context;
};
