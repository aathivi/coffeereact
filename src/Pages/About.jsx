import React from 'react';
import '../components/About.css';

const About = () => {
  return (
    <div className="about-container">
      <h1>About Our Coffee Web</h1>
      <p>
        Welcome to our coffee website! We are passionate about bringing you the finest coffee experiences.
        Our platform offers a variety of coffee-related services, from brewing tips to product recommendations.
      </p>
      <section>
        <h2>Our Mission</h2>
        <p>
          To connect coffee lovers worldwide and provide high-quality information and products that enhance
          your coffee journey.
        </p>
      </section>
      <section>
        <h2>Our Story</h2>
        <p>
          Founded in 2023, our team of coffee enthusiasts started this project to share our love for coffee
          with the community. We believe in sustainability, quality, and innovation in everything we do.
        </p>
      </section>
      <section>
        <h2>Contact Us</h2>
        <p>
          Have questions? Reach out to us at contact@coffeeweb.com or follow us on social media.
        </p>
      </section>
    </div>
  );
};

export default About;
