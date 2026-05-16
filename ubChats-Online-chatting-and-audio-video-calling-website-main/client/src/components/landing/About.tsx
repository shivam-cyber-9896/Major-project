import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-header">
          <span className="about-badge">About Us</span>
          <h2 className="about-title">Our Story</h2>
          <p className="about-description">
            Stream Chat was founded with a simple mission: to make communication 
            seamless, secure, and accessible to everyone.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="about-card-title">Our Mission</h3>
            <p className="about-card-text">
              To connect people around the world through fast, secure, and 
              reliable messaging. We believe communication should be simple 
              and accessible to everyone.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="about-card-title">Our History</h3>
            <p className="about-card-text">
              Founded in 2023, Stream Chat started as a small project and has 
              grown to serve millions of users worldwide. We're constantly 
              evolving to meet your needs.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="about-card-title">Our Team</h3>
            <p className="about-card-text">
              We're a diverse team of engineers, designers, and communicators 
              passionate about building the best messaging experience possible.
            </p>
          </div>

          <div className="about-card">
            <div className="about-icon">
              <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="about-card-title">Our Values</h3>
            <p className="about-card-text">
              Privacy, security, and user trust are at the core of everything 
              we do. We never compromise on protecting your personal 
              conversations.
            </p>
          </div>
        </div>

        <div className="about-stats">
          <div className="about-stat">
            <div className="about-stat-value">10M+</div>
            <div className="about-stat-label">Active Users</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-value">150+</div>
            <div className="about-stat-label">Countries</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-value">500M+</div>
            <div className="about-stat-label">Messages/Day</div>
          </div>
          <div className="about-stat">
            <div className="about-stat-value">99.9%</div>
            <div className="about-stat-label">Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
