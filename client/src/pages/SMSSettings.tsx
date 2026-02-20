import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Bell, AlertCircle, CheckCircle } from 'lucide-react';

export default function SMSSettings() {
  const [phoneNumber, setPhoneNumber] = useState('+1 (555) 123-4567');
  const [smsPreferences, setSmsPreferences] = useState({
    renewalReminders: true,
    inactiveReminders: true,
    specialOffers: true,
    weeklyTips: false,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    setIsEditing(false);
  };

  const togglePreference = (key: keyof typeof smsPreferences) => {
    setSmsPreferences(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-8">
          <div className="flex items-center gap-3 mb-2">
            <MessageCircle className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">SMS Notification Settings</h1>
          </div>
          <p className="text-muted-foreground">Manage how we stay connected with you</p>
        </div>
      </header>

      {/* Content */}
      <div className="container py-12">
        <div className="max-w-2xl mx-auto">
          {/* Success Message */}
          {saved && (
            <Card className="mb-6 p-4 rounded-xl border-2 border-primary/30 bg-primary/10 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-primary font-semibold">Settings saved successfully!</p>
            </Card>
          )}

          {/* Phone Number Section */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-border mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Phone Number</h2>

            {!isEditing ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Current phone number</p>
                  <p className="text-xl font-semibold text-foreground">{phoneNumber}</p>
                  <Badge className="mt-3 bg-primary/20 text-primary border-primary/30">
                    ✓ Verified
                  </Badge>
                </div>
                <Button
                  variant="outline"
                  className="rounded-full"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border-2 border-border bg-card focus:outline-none focus:border-primary transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Include country code for international numbers
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button
                    size="sm"
                    className="rounded-full"
                    onClick={handleSave}
                  >
                    Save Changes
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* SMS Preferences */}
          <Card className="p-8 rounded-2xl shadow-lg border-2 border-border">
            <h2 className="text-2xl font-bold text-foreground mb-6">Notification Preferences</h2>

            <div className="space-y-4">
              {[
                {
                  key: 'renewalReminders',
                  title: 'Renewal Reminders',
                  description: 'Get SMS 14 days before your subscription renews',
                  icon: '🔄',
                },
                {
                  key: 'inactiveReminders',
                  title: 'Reactivation Reminders',
                  description: 'Gentle reminder if you haven\'t exercised in 30 days',
                  icon: '💪',
                },
                {
                  key: 'specialOffers',
                  title: 'Special Offers',
                  description: 'Exclusive deals and discounts just for you',
                  icon: '🎁',
                },
                {
                  key: 'weeklyTips',
                  title: 'Weekly Tips',
                  description: 'Health tips and exercise modifications every week',
                  icon: '💡',
                },
              ].map((pref) => (
                <div
                  key={pref.key}
                  className="flex items-start justify-between p-4 rounded-xl border-2 border-border hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => togglePreference(pref.key as keyof typeof smsPreferences)}
                >
                  <div className="flex items-start gap-4 flex-grow">
                    <span className="text-2xl">{pref.icon}</span>
                    <div>
                      <h3 className="font-semibold text-foreground">{pref.title}</h3>
                      <p className="text-sm text-muted-foreground">{pref.description}</p>
                    </div>
                  </div>
                  <div
                    className={`flex-shrink-0 w-12 h-7 rounded-full transition-colors ${
                      smsPreferences[pref.key as keyof typeof smsPreferences]
                        ? 'bg-primary'
                        : 'bg-muted'
                    } flex items-center px-1`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        smsPreferences[pref.key as keyof typeof smsPreferences]
                          ? 'translate-x-5'
                          : 'translate-x-0'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Info Section */}
          <Card className="mt-8 p-6 rounded-2xl border-2 border-primary/20 bg-primary/5">
            <div className="flex gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">About SMS Reminders</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• SMS reminders are sent to help you stay consistent with your routine</li>
                  <li>• We never share your phone number with third parties</li>
                  <li>• Standard SMS rates may apply from your carrier</li>
                  <li>• You can change these settings anytime</li>
                  <li>• Opt-out by replying STOP to any SMS</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Retention Impact */}
          <Card className="mt-8 p-8 rounded-2xl shadow-lg border-2 border-primary/20 bg-gradient-to-r from-primary/10 to-accent/10">
            <h3 className="text-xl font-bold text-foreground mb-4">Why SMS Reminders Matter</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-2">25%</p>
                <p className="text-sm text-muted-foreground">Higher retention rate</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-2">3x</p>
                <p className="text-sm text-muted-foreground">More likely to complete routine</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-primary mb-2">87%</p>
                <p className="text-sm text-muted-foreground">Open rate for SMS</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
