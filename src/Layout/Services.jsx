import "./Services.css";
import {
  FiCode,
  FiCloud,
  FiShield,
  FiBarChart2,
  FiTrendingUp,
  FiPenTool
} from "react-icons/fi";

export default function Services() {
  return (
    <section className="services">

      <div className="services-container">

        <span className="services-tag">Our Services</span>

        <h2>
          Why you should get our <br />
          <span>Professional Services</span>
        </h2>

        <div className="services-grid">

          {/* CARD */}
          <div className="card">
            <div className="card-top">
              <div className="icon-box blue"><FiCode /></div>
              <h3>Agile Software Delivery</h3>
            </div>

            <p>
              We help our clients develop software products and solutions using agile methodologies.
            </p>

            <a href="#">Learn more →</a>
          </div>

          <div className="card">
            <div className="card-top">
              <div className="icon-box blue"><FiCloud /></div>
              <h3>Cloud Engineering</h3>
            </div>

            <p>
              Offer cloud-based solutions and services to scale, secure, and optimize operations.
            </p>

            <a href="#">Learn more →</a>
          </div>

          <div className="card">
            <div className="card-top">
              <div className="icon-box blue"><FiShield /></div>
              <h3>Strategic Assurance</h3>
            </div>

            <p>
              Ensuring technology and business strategies are aligned and secure.
            </p>

            <a href="#">Learn more →</a>
          </div>

          <div className="card">
            <div className="card-top">
              <div className="icon-box blue"><FiBarChart2 /></div>
              <h3>Data Science & Artificial Intelligence</h3>
            </div>

            <p>
              Extract meaningful insights, build predictive models and automate processes.
            </p>

            <a href="#">Learn more →</a>
          </div>

          <div className="card">
            <div className="card-top">
              <div className="icon-box blue"><FiTrendingUp /></div>
              <h3>Business Analytics Insight</h3>
            </div>

            <p>
              Analyze data to gain insights that improve efficiency and decision-making.
            </p>

            <a href="#">Learn more →</a>
          </div>

          <div className="card">
            <div className="card-top">
              <div className="icon-box blue"><FiPenTool /></div>
              <h3>Product Design</h3>
            </div>

            <p>
              Design user-friendly and innovative digital or physical products.
            </p>

            <a href="#">Learn more →</a>
          </div>

        </div>

      </div>

    </section>
  );
}