import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface Story {
  id: string;
  name: string;
  age: number;
  image: string;
  title: string;
  testimonial: string;
  results: string[];
  videoUrl?: string;
  duration: string;
}

const successStories: Story[] = [
  {
    id: '1',
    name: 'Margaret Johnson',
    age: 72,
    image: '👩‍🦱',
    title: 'From Pain to Playing with Grandchildren',
    testimonial:
      'I could barely lift my arm above my shoulder. After just 6 weeks of consistent exercises, I\'m pain-free and can play with my grandchildren again! The clear instructions made it so easy to follow.',
    results: [
      '90% reduction in shoulder pain',
      'Can lift arm overhead without discomfort',
      'Increased flexibility and range of motion',
      'More active with family',
    ],
    duration: '6 weeks',
  },
  {
    id: '2',
    name: 'Robert Martinez',
    age: 68,
    image: '👨‍🦳',
    title: 'Regaining Strength and Confidence',
    testimonial:
      'As a retired teacher, I wanted to stay active. These exercises have been a game-changer. I feel stronger, more confident, and my posture has improved dramatically. Highly recommended!',
    results: [
      'Improved posture and alignment',
      'Increased shoulder strength',
      'Better balance and stability',
      'More energy throughout the day',
    ],
    duration: '8 weeks',
  },
  {
    id: '3',
    name: 'Patricia Williams',
    age: 75,
    image: '👩‍🦲',
    title: 'Professional Recommendation',
    testimonial:
      'As a nurse, I can vouch for the quality of these exercises. They\'re safe, effective, and well-explained. I\'ve recommended them to all my friends and patients. The best investment in health I\'ve made.',
    results: [
      'Approved by healthcare professionals',
      'Safe and effective for all levels',
      'Recommended to family and friends',
      'Sustainable long-term routine',
    ],
    duration: '12 weeks',
  },
];

export default function SuccessStories() {
  const [selectedStory, setSelectedStory] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Success Stories</h1>
          <p className="text-muted-foreground">Real people, real results. Inspiring transformations from our community</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-5xl mx-auto">
          {/* Hero Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-8 rounded-2xl shadow-lg border-2 border-border text-center">
              <p className="text-4xl font-bold text-primary mb-2">500+</p>
              <p className="text-muted-foreground">Seniors Transformed</p>
            </Card>
            <Card className="p-8 rounded-2xl shadow-lg border-2 border-border text-center">
              <p className="text-4xl font-bold text-primary mb-2">4.9★</p>
              <p className="text-muted-foreground">Average Rating</p>
            </Card>
            <Card className="p-8 rounded-2xl shadow-lg border-2 border-border text-center">
              <p className="text-4xl font-bold text-primary mb-2">87%</p>
              <p className="text-muted-foreground">Pain Reduction Rate</p>
            </Card>
          </div>

          {/* Stories Grid */}
          <div className="space-y-8">
            {successStories.map((story) => (
              <Card
                key={story.id}
                className="overflow-hidden border-2 border-border hover:border-primary/50 transition-all rounded-3xl shadow-lg"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image/Avatar Section */}
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-12 flex flex-col items-center justify-center">
                    <div className="text-8xl mb-6">{story.image}</div>
                    <h3 className="text-2xl font-bold text-foreground text-center mb-2">{story.name}</h3>
                    <p className="text-muted-foreground text-center mb-4">Age {story.age}</p>
                    <Badge className="bg-primary/20 text-primary border-primary/30">
                      {story.duration} of results
                    </Badge>
                  </div>

                  {/* Content Section */}
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <h2 className="text-2xl font-bold text-foreground mb-4">{story.title}</h2>

                    {/* Testimonial */}
                    <blockquote className="mb-6 italic text-foreground/90 border-l-4 border-primary pl-4">
                      "{story.testimonial}"
                    </blockquote>

                    {/* Results */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Key Results:</h4>
                      <ul className="space-y-2">
                        {story.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-primary font-bold flex-shrink-0">✓</span>
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                      ))}
                      <span className="ml-2 text-sm text-muted-foreground">5 out of 5 stars</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Video Testimonials Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Video Testimonials</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map((idx) => (
                <Card
                  key={idx}
                  className="overflow-hidden border-2 border-border hover:border-primary/50 transition-all rounded-2xl shadow-lg cursor-pointer group"
                  onClick={() => setSelectedStory(`video-${idx}`)}
                >
                  <div className="relative bg-gradient-to-br from-primary/20 to-accent/20 aspect-video flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                      <Play className="w-16 h-16 text-white fill-white" />
                    </div>
                    <div className="text-6xl">🎥</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-foreground mb-1">Customer Testimonial {idx}</h3>
                    <p className="text-sm text-muted-foreground">2:30 minutes</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <Card className="mt-16 p-12 rounded-3xl shadow-lg border-2 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Write Your Own Success Story?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join hundreds of seniors who have transformed their shoulder health and quality of life.
            </p>
            <Button
              size="lg"
              className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => (window.location.href = '/pricing')}
            >
              Get Started Today
            </Button>
          </Card>

          {/* Community Stats */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Join our growing community of healthy, active seniors
            </p>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <div>
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Active Members</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Countries</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">10,000+</p>
                <p className="text-sm text-muted-foreground">Workouts Completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
