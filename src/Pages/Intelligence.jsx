import "./Intelligence.css";

/* ✅ IMPORT ICONS */
import { FaRobot } from "react-icons/fa";
import { GiBrain } from "react-icons/gi";
import { BsChatDots } from "react-icons/bs";

export default function Intelligence() {
  return (
    <>
      {/* HERO */}
      <section className="ai-hero">
        <div className="ai-overlay"></div>

        <div className="ai-content">
          <h1>AI & Intelligence Solutions</h1>
          <p>
            Harness the power of artificial intelligence with our comprehensive suite of
            solutions. From computer vision to natural language processing, we help
            businesses transform data into actionable insights.
          </p>
        </div>
      </section>

      {/* AI SOLUTIONS */}
      <section className="ai-solutions">

        <span className="tag">AI Solutions</span>

        <h2>Our AI Solutions</h2>

        <p className="subtitle">
          Explore our comprehensive suite of artificial intelligence solutions
        </p>

        {/* CARDS */}
        <div className="ai-cards">

          {/* CARD 1 */}
          <div className="ai-card">
            <div className="icon-box">
              <FaRobot />
            </div>

            <h3>Computer Vision</h3>

            <p>
              Advanced image recognition and processing solutions for your business needs.
            </p>

            <ul>
              <li>Object Detection</li>
              <li>Facial Recognition</li>
              <li>Image Classification</li>
            </ul>
          </div>

          {/* CARD 2 */}
          <div className="ai-card">
            <div className="icon-box">
              <GiBrain />
            </div>

            <h3>Natural Language Processing</h3>

            <p>
              Transform text data into meaningful insights with our NLP solutions.
            </p>

            <ul>
              <li>Sentiment Analysis</li>
              <li>Text Classification</li>
              <li>Language Translation</li>
            </ul>
          </div>

          {/* CARD 3 */}
          <div className="ai-card">
            <div className="icon-box">
              <BsChatDots />
            </div>

            <h3>Large Language Models</h3>

            <p>
              State-of-the-art language models for advanced text generation and understanding.
            </p>

            <ul>
              <li>Text Generation</li>
              <li>Context Understanding</li>
              <li>Multi-language Support</li>
            </ul>
          </div>

        </div>
      </section>

{/* ================= TRANSFORM SECTION ================= */}
<section className="ai-transform">

  <div className="transform-container">

    {/* LEFT */}
    <div className="transform-left">

      <h2>Transform Your Business with AI</h2>

      <p>
        Our AI solutions help businesses automate processes, gain insights
        from data, and make better decisions. We combine cutting-edge
        technology with industry expertise to deliver measurable results.
      </p>

      <div className="transform-list">
        <div className="item">✔ Automate repetitive tasks and workflows</div>
        <div className="item">✔ Extract valuable insights from your data</div>
        <div className="item">✔ Make data-driven decisions with confidence</div>
      </div>

    </div>

    {/* RIGHT */}
    <div className="transform-right">

      <img src="/images/fx.webp" alt="AI Technology" />

      {/* FLOAT CARD */}
      <div className="floating-card">
        <div className="fc-icon">⚡</div>
        <div>
          <h4>AI-Powered Solutions</h4>
          <p>Transform your business with our cutting-edge AI technology</p>
        </div>
      </div>

    </div>

  </div>

</section>




      
    </>
  );
}