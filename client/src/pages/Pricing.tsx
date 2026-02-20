import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Heart, Zap } from 'lucide-react';
import { CheckoutButton } from '@/components/CheckoutButton';

type BillingPeriod = 'one-time' | 'monthly';

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('one-time');

  const pricingTiers = {
    'one-time': [
      {
        id: 'basic-onetime',
        name: 'Basic Guide',
        price: 4.99,
        description: 'Perfect for individual seniors',
        icon: Heart,
        features: [
          '10 illustrated shoulder exercises',
          'Step-by-step instructions',
          'Safety precautions guide',
          'PDF download',
          'Print-ready format'
        ],
        cta: 'Get Basic Guide',
        popular: false
      },
      {
        id: 'bundle-onetime',
        name: 'Premium Bundle',
        price: 19.99,
        description: 'Complete wellness package',
        icon: Zap,
        features: [
          '10 shoulder exercises',
          'Bonus exercises (neck, back, hip)',
          'Printable workout logs',
          'Progress tracking templates',
          'Email support and tips',
          'Lifetime access'
        ],
        cta: 'Get Premium Bundle',
        popular: true
      },
      {
        id: 'professional-onetime',
        name: 'Professional Edition',
        price: 14.99,
        description: 'For clinics and institutions',
        icon: CheckCircle,
        features: [
          '10 illustrated shoulder exercises',
          'Professional-grade PDF',
          'Institutional use rights',
          'Bulk printing license',
          'Healthcare provider resources',
          'Priority support'
        ],
        cta: 'Get Professional Edition',
        popular: false
      }
    ],
    'monthly': [
      {
        id: 'basic-monthly',
        name: 'Basic Guide',
        price: 2.99,
        description: 'Perfect for individual seniors',
        icon: Heart,
        features: [
          '10 illustrated shoulder exercises',
          'Step-by-step instructions',
          'Safety precautions guide',
          'PDF download',
          'Monthly updates and tips'
        ],
        cta: 'Subscribe Now',
        popular: false
      },
      {
        id: 'bundle-monthly',
        name: 'Premium Bundle',
        price: 9.99,
        description: 'Complete wellness package',
        icon: Zap,
        features: [
          '10 shoulder exercises',
          'Bonus exercises (neck, back, hip)',
          'Printable workout logs',
          'Progress tracking templates',
          'Monthly new exercises',
          'Priority email support'
        ],
        cta: 'Subscribe Now',
        popular: true
      },
      {
        id: 'professional-monthly',
        name: 'Professional Edition',
        price: 7.99,
        description: 'For clinics and institutions',
        icon: CheckCircle,
        features: [
          '10 illustrated shoulder exercises',
          'Professional-grade PDF',
          'Institutional use rights',
          'Bulk printing license',
          'Monthly updates',
          'Priority support'
        ],
        cta: 'Subscribe Now',
        popular: false
      }
    ]
  };

  const currentTiers = pricingTiers[billingPeriod];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Choose Your Plan
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Affordable access to professional shoulder exercises designed for seniors
            </p>

            {/* Billing Toggle */}
            <div className="flex justify-center gap-4 pt-8">
              <Button
                variant={billingPeriod === 'one-time' ? 'default' : 'outline'}
                size="lg"
                className="rounded-full px-8"
                onClick={() => setBillingPeriod('one-time')}
              >
                One-Time Purchase
              </Button>
              <Button
                variant={billingPeriod === 'monthly' ? 'default' : 'outline'}
                size="lg"
                className="rounded-full px-8"
                onClick={() => setBillingPeriod('monthly')}
              >
                Monthly Subscription
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {currentTiers.map((tier) => {
              const Icon = tier.icon;
              return (
                <Card
                  key={tier.id}
                  className={`relative overflow-hidden rounded-3xl shadow-xl border-2 transition-all duration-300 hover:shadow-2xl flex flex-col ${
                    tier.popular
                      ? 'border-accent bg-accent/5 md:scale-105 md:z-10'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-accent text-accent-foreground py-2 text-center font-semibold text-sm">
                      Most Popular ⭐
                    </div>
                  )}

                  <div className={`p-8 ${tier.popular ? 'pt-16' : ''} flex-1 flex flex-col`}>
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                      <h3 className="text-2xl font-bold text-foreground">{tier.name}</h3>
                    </div>

                    <p className="text-muted-foreground mb-6 text-sm">{tier.description}</p>

                    {/* Price */}
                    <div className="mb-8">
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl font-bold text-primary">${tier.price}</span>
                        <span className="text-muted-foreground">
                          {billingPeriod === 'monthly' ? '/month' : 'one-time'}
                        </span>
                      </div>
                      {billingPeriod === 'monthly' && (
                        <p className="text-sm text-muted-foreground mt-2">
                          Cancel anytime, no commitment
                        </p>
                      )}
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-8 flex-1">
                      {tier.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-foreground/90">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <CheckoutButton
                      productId={tier.id}
                      productName={tier.name}
                      size="lg"
                      className={`w-full rounded-full font-semibold transition-all duration-300 ${
                        tier.popular
                          ? 'bg-primary text-primary-foreground hover:shadow-lg'
                          : 'bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground'
                      }`}
                    >
                      {tier.cta}
                    </CheckoutButton>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

            <div className="space-y-6">
              {[
                {
                  q: 'What do I get immediately after purchase?',
                  a: 'You\'ll receive instant access to download your PDF guide and all included materials. For subscriptions, you\'ll also receive a welcome email with setup instructions.'
                },
                {
                  q: 'Can I cancel my subscription anytime?',
                  a: 'Yes! Monthly subscriptions can be canceled anytime without penalties. You\'ll retain access through the end of your billing period.'
                },
                {
                  q: 'Is there a difference between the guides?',
                  a: 'The Basic Guide includes 10 shoulder exercises. The Professional Edition adds institutional use rights. The Premium Bundle includes bonus exercises, workout logs, and email support.'
                },
                {
                  q: 'Do you offer refunds?',
                  a: 'We stand behind our products. If you\'re not satisfied within 30 days, contact us for a full refund.'
                },
                {
                  q: 'Is my payment information secure?',
                  a: 'Yes! We use Stripe, a trusted payment processor. Your payment information is encrypted and never stored on our servers.'
                },
                {
                  q: 'Can institutions use the Professional Edition?',
                  a: 'Yes! The Professional Edition includes institutional use rights for clinics, healthcare providers, and fitness centers.'
                }
              ].map((item, idx) => (
                <div key={idx} className="border-b border-border pb-6 last:border-b-0">
                  <h3 className="font-semibold text-lg text-foreground mb-2">{item.q}</h3>
                  <p className="text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">What Our Customers Say</h2>
              <p className="text-xl text-muted-foreground">Real stories from seniors who've improved their shoulder health</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Margaret Johnson',
                  age: 72,
                  title: 'Retired Teacher',
                  testimonial: 'These exercises have been a game-changer for me! My shoulder pain has decreased significantly, and I can now play with my grandchildren without discomfort.',
                  rating: 5,
                  image: '👵',
                },
                {
                  name: 'Robert Chen',
                  age: 68,
                  title: 'Retired Engineer',
                  testimonial: 'The clear instructions and illustrations make it so easy to follow. I appreciate how the guide is designed specifically for seniors. Highly recommended!',
                  rating: 5,
                  image: '👴',
                },
                {
                  name: 'Patricia Williams',
                  age: 75,
                  title: 'Retired Nurse',
                  testimonial: 'As a healthcare professional, I can vouch for the quality of these exercises. They\'re safe, effective, and have helped me maintain my mobility and independence.',
                  rating: 5,
                  image: '👵',
                },
              ].map((testimonial, idx) => (
                <Card key={idx} className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-all hover:shadow-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-4xl">{testimonial.image}</div>
                    <div>
                      <p className="font-bold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.age} years old</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{testimonial.title}</p>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-400">⭐</span>
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed italic">"{testimonial.testimonial}"</p>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">Join 500+ seniors who've transformed their shoulder health</p>
              <Badge className="bg-primary/20 text-primary border-primary/30">⭐ 4.9/5 Average Rating</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6 bg-gradient-to-r from-primary/10 to-accent/10 p-12 rounded-3xl border-2 border-primary/20">
            <h2 className="text-3xl font-bold text-foreground">
              Ready to Start Your Wellness Journey?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join hundreds of seniors improving their shoulder health with our guided exercises.
            </p>
            <Button
              size="lg"
              className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Choose Your Plan Above
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground">
              Always consult with your doctor before starting any new exercise program.
            </p>
            <p className="text-sm text-muted-foreground">
              © 2026 Shoulder Exercises for Seniors. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
