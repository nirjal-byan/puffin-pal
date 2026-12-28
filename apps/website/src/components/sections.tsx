import { APP_URL } from "@/config/app";
import { FEATURES, QUESTIONS, SAFEGUARDS, STEPS } from "@/constants/content";

export function Features() {
  return (
    <section className="section container" id="features">
      <header className="section-heading">
        <h2>Everything the back office needs</h2>
        <p>Six connected areas that share the same clients, people and records.</p>
      </header>
      <div className="feature-grid">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <article key={title} className="card">
            <Icon aria-hidden="true" size={24} strokeWidth={1.75} />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section band" id="how-it-works">
      <div className="container">
        <header className="section-heading">
          <h2>Up and running in three steps</h2>
        </header>
        <ol className="step-list">
          {STEPS.map((step) => (
            <li key={step.title} className="card">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Safeguards() {
  return (
    <section className="section container" id="trust">
      <header className="section-heading">
        <h2>Built to keep records straight</h2>
      </header>
      <dl className="safeguard-grid">
        {SAFEGUARDS.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Questions() {
  return (
    <section className="section container narrow" id="faq">
      <header className="section-heading">
        <h2>Common questions</h2>
      </header>
      {QUESTIONS.map((item) => (
        <details key={item.question} className="card">
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}

export function CallToAction() {
  return (
    <section className="container">
      <div className="cta">
        <h2>See your business clearly</h2>
        <p>Create a workspace and add your first client in a few minutes.</p>
        <a className="button secondary large" href={APP_URL}>
          Get started
        </a>
      </div>
    </section>
  );
}
