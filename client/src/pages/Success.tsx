import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, Download, Mail, Home } from 'lucide-react';
import UpsellFunnel from '@/components/UpsellFunnel';

export default function Success() {
  const [location] = useLocation();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [sessionData, setSessionData] = useState<any>(null);
  const [showUpsell, setShowUpsell] = useState(true);

  useEffect(() => {
    // Extract session ID from URL
    const params = new URLSearchParams(window.location.search);
    const id = params.get('session_id');
    setSessionId(id);

    if (id) {
      // Fetch session details
      fetch(`/api/checkout/session/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setSessionData(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Failed to fetch session:', error);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  return (
    <>
      {showUpsell && <UpsellFunnel onClose={() => setShowUpsell(false)} />}
      <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/5">
      {/* Success Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="bg-primary/20 rounded-full p-6 animate-pulse">
                <CheckCircle className="w-24 h-24 text-primary" />
              </div>
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Thank You! 🎉
              </h1>
              <p className="text-xl text-muted-foreground">
                Your purchase was successful. We're excited to help you on your wellness journey!
              </p>
            </div>

            {/* Order Details Card */}
            {!loading && sessionData && (
              <Card className="p-8 shadow-lg rounded-3xl border-2 border-primary/20">
                <div className="space-y-4 text-left">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                      <p className="font-semibold text-foreground">{sessionId?.substring(0, 20)}...</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Amount</p>
                      <p className="font-semibold text-foreground">
                        ${(sessionData.amount_total / 100).toFixed(2)} {sessionData.currency?.toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <p className="font-semibold text-foreground">{sessionData.customer_email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Status</p>
                      <p className="font-semibold text-primary capitalize">{sessionData.status}</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Next Steps */}
            <Card className="p-8 shadow-lg rounded-3xl border-2 border-border bg-card">
              <h2 className="text-2xl font-bold text-foreground mb-6">What's Next?</h2>
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Check Your Email</h3>
                    <p className="text-muted-foreground">
                      We've sent you a welcome email with your download link and instructions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Download className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Download Your Guide</h3>
                    <p className="text-muted-foreground">
                      Access your PDF guide immediately. Print it out or view it on your device.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Start Your Routine</h3>
                    <p className="text-muted-foreground">
                      Begin with the warm-up exercises and work through the routine at your own pace.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => (window.location.href = '/')}
              >
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 shadow-md hover:shadow-lg transition-all duration-300"
                onClick={() => (window.location.href = '/pricing')}
              >
                View Other Products
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Common Questions</h2>

            <div className="space-y-6">
              {[
                {
                  q: 'When will I receive my download link?',
                  a: 'Your download link was sent immediately to your email. Check your inbox and spam folder. If you don\'t see it, contact us at support@shoulderexercises.com'
                },
                {
                  q: 'Can I download the guide multiple times?',
                  a: 'Yes! You can download your guide as many times as you need. We recommend saving it to your device and printing a copy for easy reference.'
                },
                {
                  q: 'What if I have a subscription?',
                  a: 'Your subscription is now active. You\'ll receive monthly updates and new content. You can manage your subscription from your account dashboard.'
                },
                {
                  q: 'How do I get started with the exercises?',
                  a: 'Start with the warm-up exercises (shoulder rolls) for 2-3 minutes. Then proceed through the exercises in order. Take your time and listen to your body.'
                },
                {
                  q: 'Can I get a refund?',
                  a: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, contact us for a full refund.'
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

      {/* Footer */}
      <footer className="py-12 bg-background border-t border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-muted-foreground">
              Thank you for supporting our mission to help seniors stay active and healthy!
            </p>
            <p className="text-sm text-muted-foreground">
              © 2026 Shoulder Exercises for Seniors. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
