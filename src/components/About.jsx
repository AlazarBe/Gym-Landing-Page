import aboutImage from "../assets/Ironcore.png";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-image">
            <img src={aboutImage} alt="Gym imagery" />
          </div>
        </div>

        <div className="about-copy">
          <p className="eyebrow">WHY IRONCORE</p>
          <h2>More than a gym — your performance hub.</h2>
          <p>
            We combine modern equipment, expert coaching, and supportive
            community energy so you can train confidently and recover faster.
          </p>
          <ul>
            <li>
              <strong>24/7 access</strong> with secure entry and flexible
              membership options.
            </li>
            <li>
              <strong>Progress tracking</strong> and personalized workouts for
              every body.
            </li>
            <li>
              <strong>Small group classes</strong> in strength, HIIT, and
              mobility.
            </li>
            <li>
              <strong>Recovery lounge</strong> with stretch zones and massage
              tools.
            </li>
          </ul>
          <div className="about-buttons">
            <a href="#footer" className="btn-primary">
              Book a tour
            </a>
            <a href="#testimonials" className="btn-tertiary">
              Hear from members
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
