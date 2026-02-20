import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Heart, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function SubmitTestimonial() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    productPurchased: '',
    weeksUsing: '',
    rating: 5,
    testimonial: '',
    results: [] as string[],
    beforePhoto: null as File | null,
    afterPhoto: null as File | null,
    allowPublish: true,
    allowContact: true,
  });

  const [submitted, setSubmitted] = useState(false);

  const resultOptions = [
    'Reduced shoulder pain',
    'Improved flexibility',
    'Increased strength',
    'Better posture',
    'More energy',
    'Better sleep',
    'Increased confidence',
    'Can do activities I couldn\'t before',
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleResultToggle = (result: string) => {
    setFormData(prev => ({
      ...prev,
      results: prev.results.includes(result)
        ? prev.results.filter(r => r !== result)
        : [...prev.results, result],
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'beforePhoto' | 'afterPhoto') => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        [field]: file,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.testimonial) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (formData.results.length === 0) {
      toast.error('Please select at least one result');
      return;
    }

    // Simulate submission
    console.log('Submitting testimonial:', formData);
    toast.success('Thank you! Your testimonial has been submitted for review.');
    setSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        age: '',
        email: '',
        phone: '',
        productPurchased: '',
        weeksUsing: '',
        rating: 5,
        testimonial: '',
        results: [],
        beforePhoto: null,
        afterPhoto: null,
        allowPublish: true,
        allowContact: true,
      });
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-12 rounded-3xl shadow-lg border-2 border-border text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg" />
              <CheckCircle className="w-16 h-16 text-primary relative" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Thank You! 🎉</h2>
          <p className="text-muted-foreground mb-6">
            Your testimonial has been submitted successfully. We'll review it and may feature it on our website!
          </p>
          <p className="text-sm text-muted-foreground">
            You'll receive an email confirmation shortly.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Share Your Success Story</h1>
          <p className="text-muted-foreground">Help inspire other seniors on their wellness journey</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-2xl mx-auto">
          {/* Info Box */}
          <Card className="p-6 rounded-2xl border-2 border-primary/20 bg-primary/5 mb-8">
            <div className="flex gap-3">
              <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-foreground mb-2">Why Share Your Story?</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>✓ Inspire hundreds of seniors to improve their health</li>
                  <li>✓ Get featured on our website and social media</li>
                  <li>✓ Receive exclusive rewards and discounts</li>
                  <li>✓ Build community and connection</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Form */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-border">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Personal Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                      placeholder="Margaret Johnson"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                      placeholder="72"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                      placeholder="margaret@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>

              {/* Product & Usage */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Your Experience</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Product Purchased
                    </label>
                    <select
                      name="productPurchased"
                      value={formData.productPurchased}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="">Select a product</option>
                      <option value="basic">Basic Guide ($4.99)</option>
                      <option value="professional">Professional Guide ($14.99)</option>
                      <option value="bundle">Premium Bundle ($19.99)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      How long have you been using it?
                    </label>
                    <input
                      type="number"
                      name="weeksUsing"
                      value={formData.weeksUsing}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                      placeholder="6 weeks"
                    />
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  How would you rate your experience?
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= formData.rating
                            ? 'fill-primary text-primary'
                            : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  What results have you experienced? (Select all that apply) *
                </label>
                <div className="grid md:grid-cols-2 gap-3">
                  {resultOptions.map(result => (
                    <button
                      key={result}
                      type="button"
                      onClick={() => handleResultToggle(result)}
                      className={`p-3 rounded-lg border-2 transition-all text-left ${
                        formData.results.includes(result)
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-card hover:border-primary/50'
                      }`}
                    >
                      <span className="text-sm font-medium text-foreground">{result}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Your Story *
                </label>
                <textarea
                  name="testimonial"
                  value={formData.testimonial}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Share your experience with the shoulder exercises guide. What was your situation before? How has it improved? What would you tell other seniors?"
                />
                <p className="text-xs text-muted-foreground mt-1">Minimum 50 characters</p>
              </div>

              {/* Photos */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Before & After Photos (Optional)
                </label>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-muted-foreground mb-2">Before Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'beforePhoto')}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted-foreground mb-2">After Photo</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, 'afterPhoto')}
                      className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card"
                    />
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div className="space-y-3 p-4 rounded-lg bg-muted/30 border-2 border-border">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="allowPublish"
                    checked={formData.allowPublish}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                  <span className="text-sm text-foreground">
                    I allow my testimonial to be published on the website and social media
                  </span>
                </label>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="allowContact"
                    checked={formData.allowContact}
                    onChange={handleInputChange}
                    className="mt-1"
                  />
                  <span className="text-sm text-foreground">
                    I'm open to being contacted for interviews or case studies
                  </span>
                </label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                className="w-full rounded-full font-semibold"
              >
                Submit Your Testimonial
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting, you agree to our terms and that your story may be featured publicly.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
