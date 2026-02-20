import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Copy, Share2, Gift, TrendingUp, Mail, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export default function Referral() {
  const [copied, setCopied] = useState(false);
  const referralCode = 'MAR123456'; // This would come from user data
  const referrerName = 'Margaret Johnson';
  const discountPercentage = 20;

  const stats = {
    totalReferrals: 5,
    successfulReferrals: 3,
    totalRewards: 45.00,
    pendingRewards: 15.00,
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast.success('Referral code copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareViaEmail = () => {
    const subject = `Join me on Shoulder Exercises for Seniors - Get 20% OFF!`;
    const body = `Hi!

I've been using Shoulder Exercises for Seniors and it's been amazing for my shoulder health. I think you'd love it too!

Use my referral code: ${referralCode}
Get ${discountPercentage}% off your first purchase!

Check it out: https://shoulder-exercises.manus.space/pricing?ref=${referralCode}

Best regards,
${referrerName}`;

    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-4">
          <h1 className="text-2xl font-bold text-foreground">Share & Earn 💚</h1>
          <p className="text-muted-foreground text-sm">Invite friends and earn rewards</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="p-12 rounded-3xl shadow-lg border-2 border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10">
            <div className="text-center space-y-6">
              <Gift className="w-16 h-16 text-primary mx-auto" />
              <h2 className="text-3xl font-bold text-foreground">
                Share the Gift of Wellness
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Help your friends and family improve their shoulder health while earning rewards. It's a win-win!
              </p>
            </div>
          </Card>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Total Referrals</p>
                <p className="text-3xl font-bold text-primary">{stats.totalReferrals}</p>
              </div>
              <Share2 className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Successful</p>
                <p className="text-3xl font-bold text-primary">{stats.successfulReferrals}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Total Earned</p>
                <p className="text-3xl font-bold text-primary">${stats.totalRewards}</p>
              </div>
              <DollarSign className="w-12 h-12 text-primary/20" />
            </div>
          </Card>

          <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Pending</p>
                <p className="text-3xl font-bold text-primary">${stats.pendingRewards}</p>
              </div>
              <Gift className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Referral Code Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <Card className="p-8 rounded-3xl shadow-lg border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-6">Your Referral Code</h3>
            
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-2xl border-2 border-primary/30 mb-6">
              <p className="text-muted-foreground text-sm mb-2 uppercase tracking-wide">Share this code</p>
              <div className="flex items-center gap-4">
                <code className="text-3xl font-bold text-primary font-mono">{referralCode}</code>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={copyToClipboard}
                  className="rounded-full"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                ✓ Share your code with friends and family
              </p>
              <p className="text-sm text-muted-foreground">
                ✓ They get {discountPercentage}% off their first purchase
              </p>
              <p className="text-sm text-muted-foreground">
                ✓ You earn $15 credit for each successful referral
              </p>
            </div>
          </Card>
        </div>

        {/* Share Options */}
        <div className="max-w-2xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-6">Share Your Code</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Button
              size="lg"
              className="rounded-full h-16 text-lg bg-primary text-primary-foreground hover:shadow-lg"
              onClick={shareViaEmail}
            >
              <Mail className="w-5 h-5 mr-3" />
              Share via Email
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="rounded-full h-16 text-lg"
              onClick={() => {
                const text = `Join me on Shoulder Exercises for Seniors! Use code ${referralCode} for ${discountPercentage}% off. https://shoulder-exercises.manus.space/pricing?ref=${referralCode}`;
                navigator.share({ text });
              }}
            >
              <Share2 className="w-5 h-5 mr-3" />
              Share on Social
            </Button>
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-2xl mx-auto mb-12">
          <Card className="p-8 rounded-3xl shadow-lg border-2 border-border">
            <h3 className="text-2xl font-bold text-foreground mb-8">How It Works</h3>
            
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: 'Share Your Code',
                  description: 'Send your referral code to friends and family via email or social media',
                },
                {
                  step: 2,
                  title: 'They Get a Discount',
                  description: `Your friends receive ${discountPercentage}% off when they use your code at checkout`,
                },
                {
                  step: 3,
                  title: 'You Earn Rewards',
                  description: 'For each successful purchase, you earn $15 in credits or cash',
                },
                {
                  step: 4,
                  title: 'Redeem or Cash Out',
                  description: 'Use your rewards for upgrades or request a payout to your account',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">
                      {item.step}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 rounded-3xl shadow-lg border-2 border-border">
            <h3 className="text-2xl font-bold text-foreground mb-8">Frequently Asked Questions</h3>
            
            <div className="space-y-6">
              {[
                {
                  q: 'How much can I earn?',
                  a: 'You earn $15 for each successful referral. There\'s no limit to how much you can earn!',
                },
                {
                  q: 'When do I get paid?',
                  a: 'Rewards are credited to your account immediately. You can use them for purchases or request a payout monthly.',
                },
                {
                  q: 'Can I share my code anywhere?',
                  a: 'Yes! Share on social media, email, messaging apps, or anywhere you think it would be helpful.',
                },
                {
                  q: 'Do referrals expire?',
                  a: 'Your referral code is permanent and never expires. Keep earning rewards indefinitely!',
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <h4 className="font-bold text-foreground mb-2">{item.q}</h4>
                  <p className="text-muted-foreground">{item.a}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
