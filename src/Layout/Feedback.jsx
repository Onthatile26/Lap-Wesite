import "./Feedback.css";

export default function Feedback() {
  return (
    <section className="feedback">

      <div className="feedback-container">

        {/* TAG */}
        <span className="feedback-tag">OUR FEEDBACKS</span>

        {/* TITLE */}
        <h2>
          What they're <span>talking about us</span>
        </h2>

        <p className="feedback-sub">
          How to pursue pleasure rationally encounter consequences that painful again is there anyone who loves.
        </p>

        {/* CARDS */}
        <div className="feedback-grid">

          {/* ACTIVE CARD */}
          <div className="feedback-card active">
            <div className="stars">★★★★★</div>

            <p>
              "Etihuku delivered a sophisticated AI system that greatly enhanced our security.
              Their expertise in biometrics and clustering algorithms helped us proactively detect threats..."
            </p>

            <div className="client">
              <h4>Champion Mobile</h4>
              <span>Client</span>
            </div>
          </div>

          {/* CARD */}
          <div className="feedback-card">
            <div className="stars">★★★★★</div>

            <p>
              "Etihuku built a robust Data Warehouse that improved our data management and decision-making..."
            </p>

            <div className="client">
              <h4>ANE</h4>
              <span>Client</span>
            </div>
          </div>

          {/* CARD */}
          <div className="feedback-card">
            <div className="stars">★★★★★</div>

            <p>
              "Etihuku developed an advanced AI-powered web application for us, enabling accurate predictions..."
            </p>

            <div className="client">
              <h4>University of Eswatini</h4>
              <span>Client</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}