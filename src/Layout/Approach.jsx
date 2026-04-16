import "./Approach.css";
import {
  FiCpu,
  FiClock,
  FiShield
} from "react-icons/fi";

export default function Approach() {
  return (
    <section className="approach">

      <div className="approach-container">

        {/* LEFT (CIRCLE / VISUAL) */}
        <div className="approach-left">
          <div className="circle">
            <div className="inner-circle"></div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="approach-right">

          <span className="tag">OUR APPROACH</span>

          <h2>
            Product Development & Delivery <br />
            Excellence
          </h2>

          <p>
            We combine innovative product development strategies with efficient
            delivery processes to ensure your technology solutions are built right
            and delivered on time.
          </p>

          {/* LIST */}
          <div className="approach-list">

            <div className="item">
              <div className="icon"><FiCpu /></div>
              <div>
                <h4>Agile Methodology</h4>
                <p>We employ agile practices for regular feedback and course correction.</p>
              </div>
            </div>

            <div className="item">
              <div className="icon"><FiClock /></div>
              <div>
                <h4>Continuous Delivery</h4>
                <p>Our CI/CD pipelines ensure reliable, automated product delivery.</p>
              </div>
            </div>

            <div className="item">
              <div className="icon"><FiShield /></div>
              <div>
                <h4>Quality Assurance</h4>
                <p>Our testing strategies ensure products meet the highest quality standards.</p>
              </div>
            </div>

          </div>

          {/* BUTTON */}
          <button className="approach-btn">
            Learn Our Process →
          </button>

        </div>

      </div>

    </section>
  );
}