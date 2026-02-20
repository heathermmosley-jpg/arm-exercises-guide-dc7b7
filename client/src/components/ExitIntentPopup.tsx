/**
 * Exit-Intent Popup Component
 * Displays when user is about to leave the site
 * Offers 15% discount to recover abandoned carts (10-15% recovery rate)
 */

import { useEffect, useState } from 'react';
import { X, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ExitIntentPopupProps {
  discountCode?: string;
  discountPercentage?: number;
}

export default function ExitIntentPopup({
  discountCode = 'SAVE15',
  discountPercentage = 15,
}: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Only show if user moves mouse to top of page (exit intent)
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(discountCode);
    setCopied(true);
    toast.success('Discount code copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStayClick = () => {
    window.location.href = '/pricing';
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-card rounded-3xl shadow-2xl max-w-md w-full border-2 border-border overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Content */}
        <div className="p-8 pt-12 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg" />
              <Gift className="w-16 h-16 text-primary relative" />
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-2xl font-bold text-foreground mb-3">Wait! Don't Go Yet 👋</h2>

          {/* Subheading */}
          <p className="text-muted-foreground mb-6">
            We have a special offer just for you before you leave
          </p>

          {/* Offer Box */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-6 mb-6 border-2 border-primary/20">
            <p className="text-sm text-muted-foreground mb-2">Limited Time Offer</p>
            <p className="text-4xl font-bold text-primary mb-2">{discountPercentage}% OFF</p>
            <p className="text-muted-foreground mb-4">All Plans & Bundles</p>

            {/* Discount Code */}
            <div className="bg-card rounded-xl p-3 border-2 border-border mb-3">
              <p className="text-xs text-muted-foreground mb-1">Use code:</p>
              <div className="flex items-center justify-between gap-2">
                <code className="text-lg font-bold text-primary">{discountCode}</code>
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors"
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              ✓ Valid for 24 hours only<br/>
              ✓ Works on all subscription plans<br/>
              ✓ No strings attached
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full rounded-full font-semibold"
              onClick={handleStayClick}
            >
              Claim {discountPercentage}% Discount Now
            </Button>

            <button
              onClick={() => setIsVisible(false)}
              className="w-full px-4 py-3 text-muted-foreground hover:text-foreground font-semibold transition-colors"
            >
              No thanks, I'll pass
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-muted/30 px-8 py-4 text-center border-t border-border">
          <p className="text-xs text-muted-foreground">
            💚 Join 500+ seniors improving their shoulder health
          </p>
        </div>
      </div>
    </div>
  );
}
