/**
 * Social Proof Widget Component
 * Displays real-time purchase notifications to create urgency and build trust
 */

import { useEffect, useState } from 'react';
import { X, ShoppingBag } from 'lucide-react';

interface Notification {
  id: string;
  customerName: string;
  productName: string;
  timeAgo: string;
  timestamp: number;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    customerName: 'Margaret J.',
    productName: 'Premium Bundle',
    timeAgo: '2 min ago',
    timestamp: Date.now() - 2 * 60 * 1000,
  },
  {
    id: '2',
    customerName: 'Robert M.',
    productName: 'Basic Guide',
    timeAgo: '8 min ago',
    timestamp: Date.now() - 8 * 60 * 1000,
  },
  {
    id: '3',
    customerName: 'Patricia L.',
    productName: 'Professional Guide',
    timeAgo: '15 min ago',
    timestamp: Date.now() - 15 * 60 * 1000,
  },
  {
    id: '4',
    customerName: 'James K.',
    productName: 'Premium Bundle',
    timeAgo: '22 min ago',
    timestamp: Date.now() - 22 * 60 * 1000,
  },
  {
    id: '5',
    customerName: 'Susan W.',
    productName: 'Basic Guide',
    timeAgo: '31 min ago',
    timestamp: Date.now() - 31 * 60 * 1000,
  },
];

export default function SocialProof() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [visibleNotifications, setVisibleNotifications] = useState<string[]>([]);

  useEffect(() => {
    // Simulate new notifications appearing
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * mockNotifications.length);
      const newNotification = {
        ...mockNotifications[randomIndex],
        id: `${Date.now()}-${Math.random()}`,
        timeAgo: 'just now',
      };

      setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
      setVisibleNotifications(prev => [...prev, newNotification.id]);

      // Remove notification after 5 seconds
      setTimeout(() => {
        setVisibleNotifications(prev => prev.filter(id => id !== newNotification.id));
      }, 5000);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 space-y-2 max-w-sm">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={`bg-card border-2 border-primary/30 rounded-xl p-4 shadow-lg transform transition-all duration-300 ${
            visibleNotifications.includes(notification.id)
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-96 pointer-events-none'
          }`}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/20">
                <ShoppingBag className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-sm font-semibold text-foreground">
                {notification.customerName} purchased
              </p>
              <p className="text-xs text-muted-foreground">
                {notification.productName} • {notification.timeAgo}
              </p>
            </div>
            <button
              onClick={() =>
                setVisibleNotifications(prev => prev.filter(id => id !== notification.id))
              }
              className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
