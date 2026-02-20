import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';

interface FAQItem {
  category: string;
  questions: {
    id: string;
    question: string;
    answer: string;
  }[];
}

const faqData: FAQItem[] = [
  {
    category: 'Getting Started',
    questions: [
      {
        id: 'gs-1',
        question: 'Do I need any special equipment to do these exercises?',
        answer: 'No! All exercises can be done with just a sturdy chair. Some exercises are optional with light weights (dumbbells or water bottles), but they\'re not required. Start with bodyweight exercises and add weights only when you feel comfortable.',
      },
      {
        id: 'gs-2',
        question: 'How long does each workout take?',
        answer: 'The complete routine takes about 15-20 minutes. You can adjust this based on your fitness level. Start with 10 minutes if you\'re new to exercise, and gradually increase as you build strength and endurance.',
      },
      {
        id: 'gs-3',
        question: 'Do I need to be fit to start these exercises?',
        answer: 'Absolutely not! These exercises are specifically designed for seniors of all fitness levels. They\'re gentle and can be modified to match your current ability. Always listen to your body and progress at your own pace.',
      },
      {
        id: 'gs-4',
        question: 'What should I wear when exercising?',
        answer: 'Wear comfortable, loose-fitting clothing that allows you to move freely. Supportive shoes are recommended. Avoid tight clothing that restricts movement or makes you uncomfortable.',
      },
    ],
  },
  {
    category: 'Safety & Health',
    questions: [
      {
        id: 'sh-1',
        question: 'Is it safe for me to do these exercises?',
        answer: 'These exercises are designed to be safe for seniors. However, always consult with your doctor or healthcare provider before starting any new exercise program, especially if you have existing health conditions, injuries, or take medications that might affect your ability to exercise.',
      },
      {
        id: 'sh-2',
        question: 'What should I do if I feel pain during exercise?',
        answer: 'Stop immediately if you feel sharp pain. Mild discomfort or muscle fatigue is normal, but sharp pain is not. If pain persists, consult your doctor. The guide includes modifications for different pain levels.',
      },
      {
        id: 'sh-3',
        question: 'Can I do these exercises if I have arthritis?',
        answer: 'Yes! These gentle exercises are often recommended for arthritis. They help maintain mobility and reduce stiffness. However, consult your doctor first. You may need to modify certain movements based on your specific condition.',
      },
      {
        id: 'sh-4',
        question: 'What if I have a previous shoulder injury?',
        answer: 'Inform your doctor about your injury before starting. Many exercises can be modified for previous injuries. The guide includes modifications, but professional guidance is important for your specific situation.',
      },
      {
        id: 'sh-5',
        question: 'How often should I exercise?',
        answer: 'Aim for 3-4 times per week for best results. This allows your muscles to recover between sessions. Consistency is more important than intensity. Never exercise through sharp pain.',
      },
    ],
  },
  {
    category: 'Results & Progress',
    questions: [
      {
        id: 'rp-1',
        question: 'How long before I see results?',
        answer: 'Most people notice improvements within 2-4 weeks of consistent exercise. You may feel better and more flexible after just a few sessions. Significant strength gains typically appear after 6-8 weeks of regular practice.',
      },
      {
        id: 'rp-2',
        question: 'Will these exercises help with shoulder pain?',
        answer: 'Yes! Many seniors report significant pain reduction after 4-6 weeks of consistent exercise. These exercises strengthen supporting muscles and improve mobility, which often reduces pain. Results vary by individual.',
      },
      {
        id: 'rp-3',
        question: 'Can I do these exercises every day?',
        answer: 'While you can do light stretching daily, it\'s best to do the full routine 3-4 times per week to allow muscle recovery. Daily exercise without rest days can lead to overuse injuries. Listen to your body.',
      },
      {
        id: 'rp-4',
        question: 'How do I track my progress?',
        answer: 'Use the printable workout log included in the guide. Record the date, which exercises you completed, and how you felt. Note any improvements in mobility, strength, or pain levels. The customer dashboard also has progress tracking tools.',
      },
    ],
  },
  {
    category: 'Pricing & Access',
    questions: [
      {
        id: 'pa-1',
        question: 'What\'s included in each plan?',
        answer: 'Basic ($4.99): 10 shoulder exercises with instructions. Professional ($14.99): Same plus institutional use rights. Premium Bundle ($19.99): Everything plus bonus exercises, workout logs, and email support.',
      },
      {
        id: 'pa-2',
        question: 'Can I get a refund?',
        answer: 'We offer a 30-day satisfaction guarantee. If you\'re not satisfied with the guide, contact our support team for a full refund. No questions asked.',
      },
      {
        id: 'pa-3',
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, Mastercard, American Express) and debit cards through our secure Stripe payment system. Your payment information is encrypted and secure.',
      },
      {
        id: 'pa-4',
        question: 'Is there a subscription option?',
        answer: 'Yes! We offer monthly subscriptions at $2.99 (Basic), $7.99 (Professional), and $9.99 (Premium Bundle). Subscriptions include monthly new content and updates.',
      },
      {
        id: 'pa-5',
        question: 'Can I upgrade my plan later?',
        answer: 'Yes! You can upgrade from a basic plan to a premium plan anytime. We\'ll credit your previous purchase toward the upgrade. Contact support for assistance.',
      },
    ],
  },
  {
    category: 'Technical & Support',
    questions: [
      {
        id: 'ts-1',
        question: 'How do I download the PDF guide?',
        answer: 'After purchase, you\'ll receive a download link via email. You can also access it from your customer dashboard. The PDF is printable and works on all devices.',
      },
      {
        id: 'ts-2',
        question: 'Can I access the guide on my phone or tablet?',
        answer: 'Yes! The guide works on all devices. You can view it online or download the PDF. The mobile-friendly website also displays all exercises clearly on smaller screens.',
      },
      {
        id: 'ts-3',
        question: 'What if I don\'t receive my download link?',
        answer: 'Check your spam/junk folder first. If you still don\'t see it, log into your customer dashboard and download it directly. Contact support if you need further assistance.',
      },
      {
        id: 'ts-4',
        question: 'How do I contact customer support?',
        answer: 'Email us at support@shoulder-exercises.com or use the contact form on our website. We typically respond within 24 hours. Premium members receive priority support.',
      },
      {
        id: 'ts-5',
        question: 'Is my personal information secure?',
        answer: 'Yes! We use industry-standard encryption and secure payment processing. Your information is never shared with third parties. We comply with all privacy regulations.',
      },
    ],
  },
  {
    category: 'Referral Program',
    questions: [
      {
        id: 'ref-1',
        question: 'How does the referral program work?',
        answer: 'Share your unique referral code with friends. When they purchase using your code, they get 20% off and you earn $15 in credits. There\'s no limit to how much you can earn!',
      },
      {
        id: 'ref-2',
        question: 'How do I share my referral code?',
        answer: 'You can share your code via email, social media, messaging apps, or anywhere you think it would be helpful. Visit your dashboard to access your referral page with sharing tools.',
      },
      {
        id: 'ref-3',
        question: 'When do I get paid for referrals?',
        answer: 'Credits are applied to your account immediately after a successful purchase. You can use them for upgrades or request a monthly payout to your account.',
      },
      {
        id: 'ref-4',
        question: 'Can I earn unlimited referral rewards?',
        answer: 'Yes! There\'s no limit. Keep sharing and earning. Many of our top referrers have earned $100+ in just a few months.',
      },
    ],
  },
];

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const allQuestions = faqData.flatMap(cat => 
    cat.questions.map(q => ({ ...q, category: cat.category }))
  );

  const filteredQuestions = allQuestions.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = faqData.map(cat => cat.category);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <div className="flex items-center gap-3 mb-2">
            <HelpCircle className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Frequently Asked Questions</h1>
          </div>
          <p className="text-muted-foreground">Find answers to common questions about our exercises and services</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          {/* Search */}
          <div className="mb-8">
            <div className="relative mb-6">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === null ? 'default' : 'outline'}
                size="sm"
                className="rounded-full"
                onClick={() => setSelectedCategory(null)}
              >
                All Categories
              </Button>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  className="rounded-full"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* FAQ Items */}
          {filteredQuestions.length > 0 ? (
            <div className="space-y-4">
              {filteredQuestions.map((item) => (
                <Card
                  key={item.id}
                  className="border-2 border-border hover:border-primary/50 transition-all cursor-pointer rounded-2xl overflow-hidden"
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-grow">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                            {item.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {item.question}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-6 h-6 text-primary flex-shrink-0 transition-transform duration-300 ${
                          expandedId === item.id ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    {expandedId === item.id && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No questions found matching your search.</p>
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory(null);
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}

          {/* Contact Section */}
          <Card className="mt-12 p-8 rounded-3xl shadow-lg border-2 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Didn't find your answer?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Our support team is here to help! Reach out with any questions or concerns.
              </p>
              <Button
                size="lg"
                className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => window.location.href = 'mailto:support@shoulder-exercises.com'}
              >
                Contact Support
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
