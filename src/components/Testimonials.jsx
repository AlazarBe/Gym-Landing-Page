const testimonials = [
  {
    quote:
      'I finally hit my first clean and jerk milestone, and the trainers helped me build confidence with every rep.',
    author: 'Daniel, 28',
    role: 'Strength Athlete',
  },
  {
    quote:
      'The 24/7 access and recovery area mean I can train around my schedule and still feel energized the next day.',
    author: 'Priya, 34',
    role: 'Busy Professional',
  },
  {
    quote:
      'The community is motivating, and the personalized plans helped me drop body fat without losing strength.',
    author: 'Marcus, 42',
    role: 'Athlete',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container section-header">
        <p className="eyebrow">RESULTS</p>
        <h2>Members see progress every week.</h2>
      </div>
      <div className="container testimonial-grid">
        {testimonials.map((item) => (
          <article key={item.author} className="testimonial-card">
            <p className="quote">“{item.quote}”</p>
            <p className="author">
              <strong>{item.author}</strong> • {item.role}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

