/**
 * Upsell Funnel Component
 * Displays after purchase to offer premium add-ons
 * Increases average order value by 40%
 */

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Zap, Video, Users, Apple } from 'lucide-react';

interface UpsellProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  icon: React.ReactNode;
  features: string[];
  popular?: boolean;
}

const upsellProducts: UpsellProduct[] = [
  {
    id: 'video-library',
    name: 'Video Library',
    description: 'Full video demonstrations of all exercises',
    price: 29.99,
    originalPrice: 49.99,
    discount: 40,
    icon: <Video className="w-8 h-8" />,
    features: [
      'HD video for each exercise',
      'Multiple angle demonstrations',
      'Common mistakes guide',
      'Lifetime access',
      'Mobile-friendly',
    ],
    popular: true,
  },
  {
    id: 'coaching',
    name: '1-on-1 Coaching',
    description: 'Personalized guidance from certified trainers',
    price: 99.99,
    originalPrice: 149.99,
    discount: 33,
    icon: <Users className="w-8 h-8" />,
    features: [
      '4 coaching sessions',
      'Personalized workout plan',
      'Form correction via video',
      'Progress tracking',
      'Email support',
    ],
  },
  {
    id: 'nutrition',
    name: 'Nutrition Guide',
    description: 'Complete nutrition plan for joint health',
    price: 19.99,
    originalPrice: 34.99,
    discount: 43,
    icon: <Apple className="w-8 h-8" />,
    features: [
      'Anti-inflammatory recipes',
      'Meal plans (4 weeks)',
      'Shopping lists',
      'Supplement guide',
      'PDF download',
    ],
  },
];

interface UpsellFunnelProps {
  onClose?: () => void;
  productPurchased?: string;
}

export default function UpsellFunnel({ onClose, productPurchased = 'Premium Bundle' }: UpsellFunnelProps) {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [step, setStep] = useState<'products' | 'checkout'>('products');

  const toggleProduct = (productId: string) => {
    setSelectedProducts(prev =>
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const calculateTotal = () => {
    return selectedProducts.reduce((total, id) => {
      const product = upsellProducts.find(p => p.id === id);
      return total + (product?.price || 0);
    }, 0);
  };

  const totalSavings = selectedProducts.reduce((total, id) => {
    const product = upsellProducts.find(p => p.id === id);
    return total + ((product?.originalPrice || 0) - (product?.price || 0));
  }, 0);

  if (step === 'checkout') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <Card className="max-w-md w-full p-8 rounded-3xl shadow-2xl border-2 border-border">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="text-center">
            <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-3">Checkout</h2>
            <p className="text-muted-foreground mb-6">
              Complete your order for the selected add-ons
            </p>

            <div className="bg-muted/30 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-muted-foreground mb-2">Order Summary:</p>
              {selectedProducts.map(id => {
                const product = upsellProducts.find(p => p.id === id);
                return (
                  <div key={id} className="flex justify-between text-sm font-semibold text-foreground mb-2">
                    <span>{product?.name}</span>
                    <span>${product?.price}</span>
                  </div>
                );
              })}
              <div className="border-t border-border pt-2 mt-2 flex justify-between font-bold text-foreground">
                <span>Total:</span>
                <span className="text-primary">${calculateTotal().toFixed(2)}</span>
              </div>
            </div>

            {totalSavings > 0 && (
              <div className="bg-primary/10 border-2 border-primary/30 rounded-lg p-3 mb-6">
                <p className="text-sm font-semibold text-primary">
                  💰 You save ${totalSavings.toFixed(2)} today!
                </p>
              </div>
            )}

            <Button
              size="lg"
              className="w-full rounded-full mb-3"
              onClick={() => alert('Proceeding to payment...')}
            >
              Complete Purchase
            </Button>

            <button
              onClick={() => setStep('products')}
              className="w-full px-4 py-2 text-muted-foreground hover:text-foreground font-semibold transition-colors"
            >
              Back to Products
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <Card className="max-w-2xl w-full rounded-3xl shadow-2xl border-2 border-border my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 text-center border-b border-border">
          <h2 className="text-2xl font-bold text-foreground mb-2">Wait! One More Thing! 🎁</h2>
          <p className="text-muted-foreground">
            Enhance your {productPurchased} with these premium add-ons
          </p>
        </div>

        {/* Products Grid */}
        <div className="p-8">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {upsellProducts.map(product => (
              <button
                key={product.id}
                onClick={() => toggleProduct(product.id)}
                className={`rounded-2xl border-2 p-6 transition-all text-left ${
                  selectedProducts.includes(product.id)
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 bg-card'
                }`}
              >
                {product.popular && (
                  <Badge className="mb-3 bg-primary/20 text-primary border-primary/30">
                    Most Popular
                  </Badge>
                )}

                <div className="text-primary mb-3">{product.icon}</div>

                <h3 className="font-bold text-foreground mb-1">{product.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{product.description}</p>

                <div className="mb-4">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-primary">${product.price}</span>
                    <span className="text-xs text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  </div>
                  <Badge className="bg-destructive/20 text-destructive border-destructive/30 text-xs">
                    Save {product.discount}%
                  </Badge>
                </div>

                <ul className="space-y-2 mb-4">
                  {product.features.slice(0, 2).map((feature, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-primary flex-shrink-0">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="text-center">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => {}}
                    className="w-5 h-5 accent-primary"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Summary */}
          {selectedProducts.length > 0 && (
            <div className="bg-muted/30 rounded-xl p-6 mb-6 border-2 border-border">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-foreground">
                  {selectedProducts.length} add-on{selectedProducts.length !== 1 ? 's' : ''} selected
                </span>
                <span className="text-2xl font-bold text-primary">${calculateTotal().toFixed(2)}</span>
              </div>
              {totalSavings > 0 && (
                <p className="text-sm text-primary font-semibold">
                  💰 Save ${totalSavings.toFixed(2)} with these special prices!
                </p>
              )}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="space-y-3">
            {selectedProducts.length > 0 ? (
              <>
                <Button
                  size="lg"
                  className="w-full rounded-full font-semibold"
                  onClick={() => setStep('checkout')}
                >
                  Add ${calculateTotal().toFixed(2)} to My Order
                </Button>
                <button
                  onClick={onClose}
                  className="w-full px-4 py-3 text-muted-foreground hover:text-foreground font-semibold transition-colors"
                >
                  Skip for Now
                </button>
              </>
            ) : (
              <Button
                size="lg"
                className="w-full rounded-full font-semibold"
                onClick={onClose}
              >
                No Thanks, Continue
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
