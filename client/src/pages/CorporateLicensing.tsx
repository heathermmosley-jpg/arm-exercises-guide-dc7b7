import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Building2, Users, TrendingUp, Mail } from 'lucide-react';

interface LicenseOption {
  id: string;
  name: string;
  users: number;
  pricePerUser: number;
  totalPrice: number;
  features: string[];
  popular?: boolean;
}

const licenseOptions: LicenseOption[] = [
  {
    id: 'small',
    name: 'Small Clinic',
    users: 10,
    pricePerUser: 8,
    totalPrice: 80,
    features: [
      'Up to 10 user licenses',
      'Unlimited access for staff',
      'Clinic branding option',
      'Email support',
      'Monthly updates',
      'Usage analytics',
    ],
  },
  {
    id: 'medium',
    name: 'Medium Facility',
    users: 50,
    pricePerUser: 6,
    totalPrice: 300,
    features: [
      'Up to 50 user licenses',
      'Unlimited access for staff',
      'Custom branding',
      'Priority email support',
      'Monthly updates',
      'Advanced analytics',
      'Dedicated account manager',
      'Quarterly training sessions',
    ],
    popular: true,
  },
  {
    id: 'large',
    name: 'Large Organization',
    users: 200,
    pricePerUser: 4,
    totalPrice: 800,
    features: [
      'Up to 200+ user licenses',
      'Unlimited access for all staff',
      'Full custom branding',
      'Priority phone & email support',
      'Monthly updates',
      'Advanced analytics & reporting',
      'Dedicated account manager',
      'Quarterly training sessions',
      'API access',
      'Custom integrations',
    ],
  },
];

export default function CorporateLicensing() {
  const [selectedOption, setSelectedOption] = useState<string | null>('medium');
  const [customUsers, setCustomUsers] = useState('');

  const handleContactSales = (optionId: string) => {
    const option = licenseOptions.find(o => o.id === optionId);
    window.location.href = `mailto:sales@shoulder-exercises.com?subject=Corporate License Inquiry - ${option?.name}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Corporate Licensing</h1>
          </div>
          <p className="text-muted-foreground">Bring shoulder wellness to your entire organization</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Perfect for Clinics, Gyms & Healthcare Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Give your team and clients access to professional-grade shoulder exercises with institutional licensing
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 rounded-2xl shadow-lg border-2 border-border">
              <Users className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Team Licensing</h3>
              <p className="text-sm text-muted-foreground">
                Unlimited staff access with one institutional license
              </p>
            </Card>

            <Card className="p-6 rounded-2xl shadow-lg border-2 border-border">
              <TrendingUp className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Volume Discounts</h3>
              <p className="text-sm text-muted-foreground">
                Save up to 50% with larger organization licenses
              </p>
            </Card>

            <Card className="p-6 rounded-2xl shadow-lg border-2 border-border">
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Dedicated Support</h3>
              <p className="text-sm text-muted-foreground">
                Priority support and account management included
              </p>
            </Card>
          </div>

          {/* Pricing Options */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Flexible Pricing Plans</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {licenseOptions.map(option => (
                <Card
                  key={option.id}
                  className={`rounded-2xl shadow-lg border-2 overflow-hidden transition-all cursor-pointer ${
                    selectedOption === option.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedOption(option.id)}
                >
                  {option.popular && (
                    <div className="bg-primary text-primary-foreground py-2 text-center font-bold text-sm">
                      ⭐ MOST POPULAR
                    </div>
                  )}

                  <div className="p-8">
                    <h3 className="text-xl font-bold text-foreground mb-2">{option.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6">
                      Up to {option.users} users
                    </p>

                    <div className="bg-muted/30 rounded-lg p-4 mb-6">
                      <p className="text-muted-foreground text-sm mb-1">Starting at</p>
                      <p className="text-3xl font-bold text-primary">
                        ${option.pricePerUser}/user
                      </p>
                      <p className="text-sm text-muted-foreground mt-2">
                        ${option.totalPrice}/month for {option.users} users
                      </p>
                    </div>

                    <Button
                      size="lg"
                      className="w-full rounded-full mb-6"
                      onClick={() => handleContactSales(option.id)}
                    >
                      Get Started
                    </Button>

                    <div className="space-y-3">
                      {option.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Custom Quote Section */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Need a Custom Plan?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-muted-foreground mb-6">
                  For organizations with unique needs or larger user bases, we offer custom licensing agreements.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground">Custom user limits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground">White-label options</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground">API integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold flex-shrink-0">✓</span>
                    <span className="text-foreground">Flexible payment terms</span>
                  </li>
                </ul>
              </div>

              <div>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Organization Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your Clinic/Facility Name"
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Estimated Users
                    </label>
                    <input
                      type="number"
                      placeholder="e.g., 150"
                      value={customUsers}
                      onChange={(e) => setCustomUsers(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@organization.com"
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <Button
                    size="lg"
                    className="w-full rounded-full"
                    onClick={() => alert('Request sent! Our sales team will contact you within 24 hours.')}
                  >
                    Request Custom Quote
                  </Button>
                </form>
              </div>
            </div>
          </Card>

          {/* Use Cases */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Who Benefits?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Physical Therapy Clinics',
                  description: 'Provide patients with professional exercise guides as part of their treatment plan',
                  icon: '🏥',
                },
                {
                  title: 'Senior Living Communities',
                  description: 'Offer wellness programs to residents with comprehensive shoulder exercises',
                  icon: '🏢',
                },
                {
                  title: 'Fitness Centers',
                  description: 'Add senior-specific programming to attract and retain older members',
                  icon: '💪',
                },
                {
                  title: 'Healthcare Systems',
                  description: 'Integrate into patient care protocols across multiple locations',
                  icon: '🏛️',
                },
              ].map((useCase, idx) => (
                <Card key={idx} className="p-6 rounded-2xl shadow-lg border-2 border-border">
                  <p className="text-4xl mb-4">{useCase.icon}</p>
                  <h3 className="font-bold text-foreground mb-2">{useCase.title}</h3>
                  <p className="text-sm text-muted-foreground">{useCase.description}</p>
                </Card>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Licensing FAQ</h2>
            <div className="space-y-6">
              {[
                {
                  q: 'What does a license include?',
                  a: 'Each license includes access to all exercises, downloadable PDF guides, progress tracking, and email support. Larger plans include dedicated account managers and custom branding.',
                },
                {
                  q: 'Can I add more users later?',
                  a: 'Yes! You can upgrade your plan anytime. We\'ll prorate any additional costs based on your billing cycle.',
                },
                {
                  q: 'Do you offer annual discounts?',
                  a: 'Yes! Annual licenses receive 15% discount. Contact our sales team for details.',
                },
                {
                  q: 'Is there a setup fee?',
                  a: 'No setup fees! You can start using your license immediately after purchase.',
                },
              ].map((faq, idx) => (
                <div key={idx}>
                  <h3 className="font-bold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
