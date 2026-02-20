import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Calendar, TrendingUp, Gift, LogOut, Mail, Settings } from 'lucide-react';

interface DashboardUser {
  name: string;
  email: string;
  joinDate: string;
  subscriptionStatus: 'active' | 'paused' | 'canceled';
  subscriptionType: 'basic' | 'professional' | 'bundle';
  nextBillingDate?: string;
}

interface PurchasedMaterial {
  id: string;
  name: string;
  type: 'guide' | 'bonus' | 'log';
  downloadUrl: string;
  downloadedAt?: string;
}

interface ProgressData {
  exercisesCompleted: number;
  totalExercises: 10;
  weeklyStreak: number;
  lastCompletedDate: string;
  progressPercentage: number;
}

export default function Dashboard() {
  const [user, setUser] = useState<DashboardUser | null>(null);
  const [materials, setMaterials] = useState<PurchasedMaterial[]>([]);
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'materials' | 'progress' | 'settings'>('overview');

  useEffect(() => {
    // Simulate loading user data
    setTimeout(() => {
      setUser({
        name: 'John Doe',
        email: 'john@example.com',
        joinDate: '2026-02-13',
        subscriptionStatus: 'active',
        subscriptionType: 'bundle',
        nextBillingDate: '2026-03-13',
      });

      setMaterials([
        {
          id: '1',
          name: 'Shoulder Exercises Guide',
          type: 'guide',
          downloadUrl: '/downloads/shoulder-exercises-guide.pdf',
          downloadedAt: '2026-02-13',
        },
        {
          id: '2',
          name: 'Bonus Exercises (Neck, Back, Hip)',
          type: 'bonus',
          downloadUrl: '/downloads/bonus-exercises.pdf',
          downloadedAt: '2026-02-14',
        },
        {
          id: '3',
          name: 'Printable Workout Log',
          type: 'log',
          downloadUrl: '/downloads/workout-log.pdf',
          downloadedAt: '2026-02-14',
        },
      ]);

      setProgress({
        exercisesCompleted: 7,
        totalExercises: 10,
        weeklyStreak: 4,
        lastCompletedDate: '2026-02-13',
        progressPercentage: 70,
      });

      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name}! 👋</h1>
            <p className="text-muted-foreground text-sm">Manage your materials and track your progress</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => (window.location.href = '/')}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border">
        <div className="container">
          <div className="flex gap-8 overflow-x-auto">
            {(['overview', 'materials', 'progress', 'settings'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 font-semibold capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Subscription Card */}
            <Card className="p-8 rounded-3xl shadow-lg border-2 border-primary/20">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">Your Subscription</h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Plan</p>
                      <Badge className="bg-primary text-primary-foreground capitalize">
                        {user?.subscriptionType} Plan
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Status</p>
                      <Badge className="bg-green-500/20 text-green-700 capitalize">
                        {user?.subscriptionStatus}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                      <p className="font-semibold text-foreground">
                        {new Date(user?.joinDate || '').toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Next Billing Date</p>
                    <p className="text-2xl font-bold text-primary">
                      {new Date(user?.nextBillingDate || '').toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="rounded-full flex-1">
                      Manage Subscription
                    </Button>
                    <Button variant="outline" className="rounded-full flex-1">
                      <Mail className="w-4 h-4 mr-2" />
                      Contact Support
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Exercises Completed</p>
                    <p className="text-3xl font-bold text-primary">{progress?.exercisesCompleted}</p>
                  </div>
                  <TrendingUp className="w-12 h-12 text-primary/20" />
                </div>
              </Card>

              <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Weekly Streak</p>
                    <p className="text-3xl font-bold text-primary">{progress?.weeklyStreak} days</p>
                  </div>
                  <Calendar className="w-12 h-12 text-primary/20" />
                </div>
              </Card>

              <Card className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-1">Progress</p>
                    <p className="text-3xl font-bold text-primary">{progress?.progressPercentage}%</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">{progress?.progressPercentage}%</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Materials Tab */}
        {activeTab === 'materials' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground mb-8">Your Materials</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {materials.map((material) => (
                <Card key={material.id} className="p-6 rounded-2xl shadow-lg border-2 border-border hover:border-primary/50 transition-all hover:shadow-xl">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{material.name}</h3>
                      <Badge className="mt-2 capitalize">{material.type}</Badge>
                    </div>
                    <Download className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Downloaded: {material.downloadedAt ? new Date(material.downloadedAt).toLocaleDateString() : 'Not yet'}
                  </p>
                  <Button
                    className="w-full rounded-full bg-primary text-primary-foreground hover:shadow-lg"
                    onClick={() => window.location.href = material.downloadUrl}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Progress Tab */}
        {activeTab === 'progress' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-foreground mb-8">Your Progress</h2>

            <Card className="p-8 rounded-3xl shadow-lg border-2 border-primary/20">
              <h3 className="text-2xl font-bold text-foreground mb-6">This Week's Activity</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <p className="font-semibold text-foreground">Exercises Completed</p>
                    <p className="text-primary font-bold">{progress?.exercisesCompleted} / {progress?.totalExercises}</p>
                  </div>
                  <div className="w-full bg-border rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-full transition-all duration-500"
                      style={{ width: `${((progress?.exercisesCompleted || 0) / (progress?.totalExercises || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="text-sm text-muted-foreground mb-3">Last Completed: {progress?.lastCompletedDate}</p>
                  <p className="text-sm text-muted-foreground">
                    🔥 You're on a <span className="font-bold text-primary">{progress?.weeklyStreak}-day streak!</span> Keep it up!
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8 rounded-3xl shadow-lg border-2 border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">Tips to Stay Consistent</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-foreground">Schedule exercises at the same time each day</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-foreground">Start with 10-15 minutes and gradually increase</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-foreground">Use the printable workout log to track sessions</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-foreground">Celebrate small wins and stay patient with progress</span>
                </li>
              </ul>
            </Card>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground mb-8">Account Settings</h2>

            <Card className="p-8 rounded-3xl shadow-lg border-2 border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">Email Preferences</h3>
              <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                  <span className="text-foreground">Receive weekly newsletter with tips and updates</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                  <span className="text-foreground">Receive special offers and promotions</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                  <span className="text-foreground">Receive reminders to complete exercises</span>
                </label>
              </div>
            </Card>

            <Card className="p-8 rounded-3xl shadow-lg border-2 border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">Account Information</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-semibold text-foreground">{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Name</p>
                  <p className="font-semibold text-foreground">{user?.name}</p>
                </div>
              </div>
              <Button variant="outline" className="mt-6 rounded-full w-full">
                <Settings className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </Card>

            <Card className="p-8 rounded-3xl shadow-lg border-2 border-red-200 bg-red-50/50">
              <h3 className="text-xl font-bold text-red-700 mb-4">Danger Zone</h3>
              <p className="text-red-600 mb-6">Once you delete your account, there is no going back. Please be certain.</p>
              <Button variant="outline" className="rounded-full text-red-600 border-red-300 hover:bg-red-50">
                Delete Account
              </Button>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
