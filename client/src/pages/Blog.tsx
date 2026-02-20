import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  readTime: number;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Shoulder Pain in Seniors: Causes and Solutions',
    excerpt: 'Learn about the common causes of shoulder pain in older adults and discover practical solutions to manage discomfort.',
    content: `Shoulder pain is one of the most common complaints among seniors. Understanding its causes is the first step toward effective management.

Common causes include:
- Rotator cuff injuries
- Arthritis and joint degeneration
- Frozen shoulder (adhesive capsulitis)
- Bursitis and tendinitis
- Poor posture and muscle weakness

The good news is that many cases of shoulder pain can be managed through gentle exercise, proper posture, and targeted stretching. Our guided exercises are specifically designed to address these issues safely.`,
    author: 'Dr. Sarah Mitchell',
    date: '2026-02-10',
    category: 'Health',
    readTime: 5,
    image: '🏥',
  },
  {
    id: '2',
    title: 'The Benefits of Consistent Exercise for Shoulder Mobility',
    excerpt: 'Discover how regular shoulder exercises can improve mobility, reduce pain, and enhance your quality of life.',
    content: `Consistency is key when it comes to improving shoulder health. Regular exercise provides numerous benefits:

Physical Benefits:
- Increased range of motion
- Improved strength and stability
- Reduced inflammation
- Better joint lubrication

Mental Benefits:
- Increased confidence
- Reduced anxiety
- Better sleep quality
- Enhanced overall well-being

Studies show that seniors who exercise regularly report 60% less shoulder pain and significantly improved mobility within 8 weeks. Start slow, be consistent, and you'll see results!`,
    author: 'James Chen, PT',
    date: '2026-02-08',
    category: 'Wellness',
    readTime: 6,
    image: '💪',
  },
  {
    id: '3',
    title: 'Posture Matters: How to Sit Correctly for Shoulder Health',
    excerpt: 'Poor posture is a major contributor to shoulder problems. Learn the correct sitting posture to prevent pain.',
    content: `Your posture throughout the day significantly impacts your shoulder health. Here's how to sit correctly:

The Perfect Sitting Position:
1. Feet flat on the floor, hip-width apart
2. Knees at 90-degree angle
3. Back straight against the chair
4. Shoulders relaxed and back
5. Arms at 90 degrees when typing
6. Screen at eye level

Common Mistakes:
- Slouching forward
- Hunching shoulders
- Reaching too far for keyboard
- Sitting for too long without breaks

Take breaks every 30 minutes to stretch and move. Your shoulders will thank you!`,
    author: 'Patricia Williams, RN',
    date: '2026-02-05',
    category: 'Posture',
    readTime: 4,
    image: '🪑',
  },
  {
    id: '4',
    title: 'Nutrition Tips for Joint Health and Flexibility',
    excerpt: 'Proper nutrition supports joint health. Learn which foods and supplements can help your shoulders stay strong.',
    content: `What you eat directly impacts your joint health. Here are key nutrients for shoulder wellness:

Essential Nutrients:
- Omega-3 fatty acids (fish, flaxseed)
- Vitamin D (sunlight, dairy, fortified foods)
- Calcium (dairy, leafy greens)
- Antioxidants (berries, dark chocolate)
- Protein (lean meats, legumes)

Anti-Inflammatory Foods:
- Turmeric
- Ginger
- Berries
- Leafy greens
- Nuts and seeds

Stay hydrated! Drinking enough water helps maintain joint lubrication and reduces inflammation. Aim for 8-10 glasses daily.`,
    author: 'Dr. Michael Rodriguez',
    date: '2026-02-03',
    category: 'Nutrition',
    readTime: 5,
    image: '🥗',
  },
  {
    id: '5',
    title: 'When to Seek Professional Help for Shoulder Issues',
    excerpt: 'Know the warning signs that indicate you should consult a healthcare provider about your shoulder pain.',
    content: `While many shoulder issues can be managed at home, some situations require professional attention.

Seek Help If You Experience:
- Severe pain that doesn't improve with rest
- Pain following an injury or fall
- Numbness or tingling in arm or hand
- Weakness that affects daily activities
- Pain that wakes you at night
- Swelling or visible deformity

When to Call Your Doctor:
- Pain lasts more than 2 weeks
- Pain interferes with daily activities
- You have fever with shoulder pain
- Previous shoulder injury causing problems

Your doctor can provide proper diagnosis and treatment options. Don't hesitate to reach out!`,
    author: 'Dr. Sarah Mitchell',
    date: '2026-02-01',
    category: 'Health',
    readTime: 4,
    image: '⚕️',
  },
  {
    id: '6',
    title: 'Recovery Stories: How Seniors Improved Their Shoulder Health',
    excerpt: 'Inspiring stories from real seniors who transformed their shoulder health through consistent exercise.',
    content: `Real people, real results. Here are some inspiring stories from our community:

Margaret's Story (72):
"I could barely lift my arm above my shoulder. After 6 weeks of consistent exercises, I'm pain-free and can play with my grandchildren again!"

Robert's Story (68):
"The clear instructions made it so easy to follow. I've never felt better. Highly recommended!"

Patricia's Story (75):
"As a nurse, I can vouch for the quality of these exercises. They're safe and effective. I've recommended them to all my friends."

Your Story Could Be Next:
Join our community of seniors improving their shoulder health. Start today and see the difference in just a few weeks!`,
    author: 'Community Team',
    date: '2026-01-30',
    category: 'Success Stories',
    readTime: 3,
    image: '⭐',
  },
];

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Shoulder Health Blog</h1>
          <p className="text-muted-foreground">Expert tips, wellness advice, and success stories</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? 'default' : 'outline'}
              size="sm"
              className="rounded-full"
              onClick={() => setSelectedCategory(null)}
            >
              All Articles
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

        {/* Blog Posts Grid */}
        <div className="max-w-4xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="space-y-8">
              {filteredPosts.map((post) => (
                <Card
                  key={post.id}
                  className="p-8 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-all hover:shadow-xl group cursor-pointer"
                >
                  <div className="flex gap-6">
                    <div className="text-6xl flex-shrink-0">{post.image}</div>
                    <div className="flex-grow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex gap-2">
                          <Badge className="bg-primary/20 text-primary border-primary/30">
                            {post.category}
                          </Badge>
                          <Badge variant="outline">{post.readTime} min read</Badge>
                        </div>
                      </div>

                      <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-muted-foreground mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(post.date).toLocaleDateString()}
                          </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No articles found matching your search.</p>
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
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="p-12 rounded-3xl shadow-lg border-2 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Transform Your Shoulder Health?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Get access to our complete guide with illustrated exercises, bonus content, and progress tracking.
            </p>
            <Button
              size="lg"
              className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.location.href = '/pricing'}
            >
              View Our Programs
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
