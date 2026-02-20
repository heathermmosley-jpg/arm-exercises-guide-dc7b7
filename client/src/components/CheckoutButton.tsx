import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ReactNode } from 'react';

interface CheckoutButtonProps {
  productId: string;
  productName: string;
  children: ReactNode;
  className?: string;
  size?: 'lg' | 'sm' | 'default';
  variant?: 'default' | 'outline';
}

export function CheckoutButton({ productId, productName, children, ...props }: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    try {
      setLoading(true);

      // Get email from user
      const email = prompt('Please enter your email address:');
      if (!email) {
        setLoading(false);
        return;
      }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        toast.error('Please enter a valid email address');
        setLoading(false);
        return;
      }

      // Get name from user
      const name = prompt('Please enter your name:');
      if (!name) {
        setLoading(false);
        return;
      }

      // Create checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId,
          email,
          name,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Checkout failed');
      }

      const data = await response.json();

      // Redirect to Stripe checkout
      if (data.checkoutUrl) {
        toast.success('Redirecting to checkout...');
        window.open(data.checkoutUrl, '_blank');
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error instanceof Error ? error.message : 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      {...props}
      onClick={handleCheckout}
      disabled={loading}
    >
      {loading ? 'Processing...' : children}
    </Button>
  );
}
