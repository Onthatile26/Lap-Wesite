import React from "react";
import "./Blog.css";

const Blog = () => {
  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="blog-hero"
        style={{ backgroundImage: "url('/images/dd1.png')" }}
      >
        <div className="blog-overlay">
          <div className="blog-content">
            <h1>Etihuku Blog</h1>
            <p>
              Insights, updates, and stories on technology, innovation, and
              business transformation.
            </p>
          </div>
        </div>
      </section>

      {/* ================= LATEST UPDATES ================= */}
      <section className="updates">
        <div className="updates-container">

          {/* LEFT */}
          <div className="updates-left">

            {/* CARD 1 */}
            <div className="update-card">
              <img src="/images/pic.jpg" alt="analytics" />
              <div className="update-content">
                <span className="tag">Update</span>
                <p className="meta">Mar 5, 2026 • 5 min read</p>
                <h3>
                  How Business Analytics Insight Transforms Decision-Making
                </h3>
                <p>
                  Discover how analytics helps businesses make better decisions.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="update-card">
              <img src="/images/eiti.jpg" alt="cloud" />
              <div className="update-content">
                <span className="tag">Update</span>
                <p className="meta">Mar 4, 2026 • 1 min read</p>
                <h3>Cloud Migration Strategies for Enterprise</h3>
                <p>
                  Learn how enterprises move systems to the cloud efficiently.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="updates-right">
            <h4>LATEST UPDATES</h4>

            <div className="side-item">
              <img src="/images/eiti.jpg" alt="" />
              <div>
                <span>UPDATE</span>
                <p>Business Analytics Insight</p>
                <small>Mar 5, 2026</small>
              </div>
            </div>

            <div className="side-item">
              <img src="/images/eiti.jpg" alt="" />
              <div>
                <span>UPDATE</span>
                <p>Cloud Migration Strategies</p>
                <small>Mar 4, 2026</small>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= TRENDING ================= */}
      <section className="trending">
        <div className="trending-container">

          <p className="trending-title">TRENDING TOPICS</p>

          <div className="tags">
            <div className="tag-pill"># business <span>1</span></div>
            <div className="tag-pill"># analytics <span>1</span></div>
            <div className="tag-pill"># insight <span>1</span></div>
            <div className="tag-pill"># transforms <span>1</span></div>
            <div className="tag-pill"># decision <span>1</span></div>
            <div className="tag-pill"># making <span>1</span></div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Blog;