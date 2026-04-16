import "./Hero.css";
import { useState, useEffect } from "react";

export default function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      {/* SLIDE 1 */}
      {slide === 0 && (
        <div className="hero-container">

          {/* TEXT */}
          <div className="hero-text animate-left">
            <span className="badge">● Leading Software Solutions</span>

            <h1>
              Transforming your <br />
              idea into reality <br />
              with <span>Etihuku</span>
            </h1>

            <p>
              Empowering businesses with innovative solutions for a brighter future
            </p>

            <button className="primary">Explore Now</button>
          </div>

          {/* IMAGES */}
          <div className="hero-images animate-right">

            <div className="img-box img-left">
              <img src="/images/hero1.jpg" alt="hero1" />
            </div>

            <div className="img-box img-right">
              <img src="/images/hero2.jpg" alt="hero2" />
            </div>

            <img src="/images/dd1.png" className="shape" alt="shape" />

          </div>

        </div>
      )}

      {/* SLIDE 2 */}
      {slide === 1 && (
        <div className="hero-container">

          {/* TEXT */}
          <div className="hero-text animate-left">
            <span className="badge orange">● Innovative Digital Solutions</span>

            <h1>
              Building the Future <br />
              with <span>Excellence</span>
            </h1>

            <p>
              Transforming businesses through cutting-edge technology and innovation
            </p>

            <button className="primary">Get Started</button>
          </div>

          {/* IMAGES */}
          <div className="hero-images animate-right">

            <div className="img-box img-left">
              <img src="/images/about.jpg" alt="about" />
            </div>

            <div className="img-box img-right">
              <img src="/images/hero3.jpg" alt="hero3" />
            </div>

            <img src="/images/dd1.png" className="shape" alt="shape" />

          </div>

        </div>
      )}

    </section>
  );
}