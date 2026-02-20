import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Copy, Download, Share2, TrendingUp, DollarSign, Users, FileText } from 'lucide-react';
import { toast } from 'sonner';

interface AffiliateStats {
  totalReferrals: number;
  activeReferrals: number;
  totalEarnings: number;
  pendingEarnings: number;
  conversionRate: number;
  clickThroughRate: number;
}

const affiliateStats: AffiliateStats = {
  totalReferrals: 24,
  activeReferrals: 18,
  totalEarnings: 360,
  pendingEarnings: 90,
  conversionRate: 12.5,
  clickThroughRate: 8.3,
};

const marketingMaterials = [
  {
    id: '1',
    name: 'Email Template 1',
    description: 'Professional email for healthcare providers',
    type: 'Email',
    downloads: 234,
  },
  {
    id: '2',
    name: 'Social Media Graphics Pack',
    description: '10 ready-to-post images for Instagram, Facebook, Twitter',
    type: 'Graphics',
    downloads: 567,
  },
  {
    id: '3',
    name: 'Blog Post Template',
    description: 'SEO-optimized blog post about shoulder health',
    type: 'Content',
    downloads: 189,
  },
  {
    id: '4',
    name: 'Landing Page Copy',
    description: 'High-converting landing page text and CTAs',
    type: 'Copy',
    downloads: 312,
  },
  {
    id: '5',
    name: 'Video Script',
    description: '2-minute video script for YouTube or TikTok',
    type: 'Video',
    downloads: 145,
  },
  {
    id: '6',
    name: 'Presentation Deck',
    description: 'Pitch deck for clinics and healthcare facilities',
    type: 'Presentation',
    downloads: 98,
  },
];

export default function AffiliateProgram() {
  const [affiliateCode] = useState('AFF-SHOULDER-2024');
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(affiliateCode);
    setCopied(true);
    toast.success('Affiliate code copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadMaterial = (materialName: string) => {
    toast.success(`Downloading ${materialName}...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Affiliate Program</h1>
          <p className="text-muted-foreground">Earn 30% commission on every sale you refer</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-6xl mx-auto">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 rounded-2xl shadow-lg border-2 border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Total Referrals</h3>
                <Users className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-primary mb-2">{affiliateStats.totalReferrals}</p>
              <p className="text-sm text-muted-foreground">
                {affiliateStats.activeReferrals} active customers
              </p>
            </Card>

            <Card className="p-6 rounded-2xl shadow-lg border-2 border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Total Earnings</h3>
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-primary mb-2">${affiliateStats.totalEarnings}</p>
              <p className="text-sm text-muted-foreground">
                ${affiliateStats.pendingEarnings} pending
              </p>
            </Card>

            <Card className="p-6 rounded-2xl shadow-lg border-2 border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Conversion Rate</h3>
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-primary mb-2">
                {affiliateStats.conversionRate}%
              </p>
              <p className="text-sm text-muted-foreground">
                {affiliateStats.clickThroughRate}% CTR
              </p>
            </Card>
          </div>

          {/* Affiliate Code Section */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10 mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Your Affiliate Code</h2>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-grow bg-card p-4 rounded-lg border-2 border-border">
                <p className="text-sm text-muted-foreground mb-1">Share this code with your audience</p>
                <p className="text-2xl font-bold font-mono text-primary">{affiliateCode}</p>
              </div>
              <Button
                size="lg"
                className="rounded-full"
                onClick={copyCode}
              >
                <Copy className="w-4 h-4 mr-2" />
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-card p-4 rounded-lg border-2 border-border">
                <p className="text-sm text-muted-foreground mb-2">Commission Rate</p>
                <p className="text-2xl font-bold text-primary">30%</p>
              </div>
              <div className="bg-card p-4 rounded-lg border-2 border-border">
                <p className="text-sm text-muted-foreground mb-2">Cookie Duration</p>
                <p className="text-2xl font-bold text-primary">90 Days</p>
              </div>
              <div className="bg-card p-4 rounded-lg border-2 border-border">
                <p className="text-sm text-muted-foreground mb-2">Payment Frequency</p>
                <p className="text-2xl font-bold text-primary">Monthly</p>
              </div>
            </div>
          </Card>

          {/* Marketing Materials */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Marketing Materials</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {marketingMaterials.map(material => (
                <Card
                  key={material.id}
                  className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <FileText className="w-8 h-8 text-primary" />
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      {material.type}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{material.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{material.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      {material.downloads} downloads
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-full"
                      onClick={() => downloadMaterial(material.name)}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-border mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">How It Works</h2>
            <div className="space-y-6">
              {[
                {
                  step: 1,
                  title: 'Share Your Code',
                  description: 'Use your unique affiliate code in emails, social media, blogs, and conversations',
                },
                {
                  step: 2,
                  title: 'People Click & Purchase',
                  description: 'Your audience clicks your link and makes a purchase within 90 days',
                },
                {
                  step: 3,
                  title: 'You Earn 30%',
                  description: 'Earn 30% commission on every sale referred through your code',
                },
                {
                  step: 4,
                  title: 'Get Paid Monthly',
                  description: 'Commissions are paid out monthly to your preferred payment method',
                },
              ].map(item => (
                <div key={item.step} className="flex gap-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Best Practices */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Affiliate Best Practices</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Email Marketing',
                  tips: [
                    'Include affiliate code in email signature',
                    'Send monthly newsletter with health tips',
                    'Share success stories from customers',
                  ],
                },
                {
                  title: 'Social Media',
                  tips: [
                    'Post before/after transformation stories',
                    'Share quick exercise tips and benefits',
                    'Use branded graphics from materials pack',
                  ],
                },
                {
                  title: 'Blog & Content',
                  tips: [
                    'Write about shoulder health benefits',
                    'Include affiliate code in blog posts',
                    'Link to success stories page',
                  ],
                },
                {
                  title: 'Healthcare Providers',
                  tips: [
                    'Recommend to physical therapy patients',
                    'Share with clinic staff and colleagues',
                    'Use presentation deck for pitches',
                  ],
                },
              ].map((section, idx) => (
                <div key={idx}>
                  <h3 className="font-bold text-foreground mb-3">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.tips.map((tip, tipIdx) => (
                      <li key={tipIdx} className="flex items-start gap-2 text-muted-foreground">
                        <span className="text-primary font-bold flex-shrink-0">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
