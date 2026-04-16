import "./Brands.css";

export default function Brands() {
  return (
    <section className="brands">
      <div className="brands-container">

        <h2>
          Worked with <span>50+</span> Popular Brands and Companies
        </h2>

        <p>
          Trusted by leading organizations to deliver exceptional solutions and services
        </p>

        {/* LOGOS */}
        <div className="brands-logos">
          <img src="/images/tech.webp" alt="tech" />
          <img src="/images/partner3.webp" alt="partner" />
          <img src="/images/gijima.webp" alt="gijima" />
          <img src="/images/mtn.webp" alt="mtn" />
          <img src="/images/curnance.webp" alt="curnance" />
        </div>

      </div>
    </section>
  );
}