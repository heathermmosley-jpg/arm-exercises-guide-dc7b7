/**
 * Featured in Media Component
 * Displays logos and mentions of health publications for credibility
 */

export default function FeaturedMedia() {
  const publications = [
    {
      name: 'Senior Health Today',
      logo: '📰',
      description: 'Featured in their "Best Exercises for Seniors" guide',
    },
    {
      name: 'Wellness Magazine',
      logo: '💚',
      description: 'Recommended in "Shoulder Pain Relief" article',
    },
    {
      name: 'Physical Therapy Weekly',
      logo: '🏥',
      description: 'Approved by certified physical therapists',
    },
    {
      name: 'Active Aging Network',
      logo: '🌟',
      description: 'Featured in their senior wellness directory',
    },
    {
      name: 'Health & Wellness Journal',
      logo: '📚',
      description: 'Cited in research on senior fitness',
    },
    {
      name: 'Senior Living Today',
      logo: '👥',
      description: 'Recommended by community centers nationwide',
    },
  ];

  return (
    <section className="py-12 bg-gradient-to-r from-primary/5 to-accent/5">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
              Trusted by Health Professionals
            </p>
            <h2 className="text-3xl font-bold text-foreground">
              Featured in Leading Health Publications
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {publications.map((pub, idx) => (
              <div
                key={idx}
                className="bg-card p-6 rounded-2xl border-2 border-border hover:border-primary/50 transition-all hover:shadow-lg text-center"
              >
                <div className="text-5xl mb-3">{pub.logo}</div>
                <h3 className="font-bold text-foreground mb-2">{pub.name}</h3>
                <p className="text-sm text-muted-foreground leading-snug">{pub.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              ✓ Trusted by 500+ seniors and healthcare providers
            </p>
            <p className="text-muted-foreground">
              ✓ Recommended by physical therapists and doctors
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
