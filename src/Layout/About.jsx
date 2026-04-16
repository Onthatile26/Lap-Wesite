import "./About.css";

export default function About() {
  return (
    <section className="about">

      <div className="about-container">

        {/* LEFT IMAGE */}
        <div className="about-image">
          <img src="/images/about.jpg" alt="about" />  {/* ✅ CORRECT */}

          {/* FLOATING CIRCLE */}
          <div className="experience">
            <h2>4+</h2>
            <p>Years of Experience in Field</p>
          </div>
        </div>

        {/* RIGHT TEXT */}
        <div className="about-text">

          <span className="tag">● WHO WE ARE</span>

          <h2>
            Experts in technology <br />
            driving digital transformation
          </h2>

          <p>
            We deliver cutting-edge solutions across the technology spectrum,
            from agile software delivery to cloud computing. Our team of experts
            helps organizations navigate digital transformation with strategic
            assurance, data science expertise, and advanced AI & machine learning capabilities.
          </p>

          {/* FEATURES */}
          <div className="about-features">

            <div className="feature">
              <div className="icon orange"></div>
              <span>Agile Software Delivery</span>
            </div>

            <div className="feature">
              <div className="icon blue"></div>
              <span>Cloud Computing Solutions</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}