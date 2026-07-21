const features = [
  {
    icon: "???",
    title: "Strength Training",
    description:
      "Build muscle, improve posture, and gain control with structured barbell, dumbbell, and bodyweight programs.",
  },
  {
    icon: "??",
    title: "Fat Loss",
    description:
      "High-intensity interval workouts, metabolic conditioning, and nutrition guidance for lasting results.",
  },
  {
    icon: "??",
    title: "Recovery & Mobility",
    description:
      "Active recovery circuits, stretch sessions, and foam rolling routines to help you move stronger.",
  },
  {
    icon: "??",
    title: "Personal Coaching",
    description:
      "One-on-one guidance from certified trainers who adapt workouts to your experience level and schedule.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container section-header">
        <p className="eyebrow">Programs</p>
        <h2>Choose a training path that fits your lifestyle.</h2>
      </div>
      <div className="container feature-grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
