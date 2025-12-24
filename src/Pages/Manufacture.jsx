import React from 'react';
import '../components/Manufacture.css';

const Manufacture = () => {
  return (
    <div className="manufacture-container">
      <h1>Coffee Manufacturing Process</h1>
      <p>Learn about how our premium coffee is carefully crafted from bean to cup.</p>

      <div className="process-steps">
        <div className="step">
          <h3>1. Harvesting</h3>
          <p>Coffee cherries are hand-picked at peak ripeness from our sustainable farms.</p>
        </div>
        <div className="step">
          <h3>2. Processing</h3>
          <p>The cherries are processed using traditional methods to extract the beans.</p>
        </div>
        <div className="step">
          <h3>3. Drying</h3>
          <p>Beans are dried naturally in the sun to reduce moisture content.</p>
        </div>
        <div className="step">
          <h3>4. Roasting</h3>
          <p>Expert roasting brings out the unique flavors and aromas of each bean.</p>
        </div>
        <div className="step">
          <h3>5. Packaging</h3>
          <p>Freshly roasted beans are packaged to preserve quality and freshness.</p>
        </div>
        <div className="step">
          <h3>6. Distribution</h3>
          <p>Our coffee reaches you through sustainable and efficient distribution channels.</p>
        </div>
      </div>

      <div className="manufacturers">
        <h2>Our Trusted Manufacturers</h2>
        <div className="manufacturer-list">
          <div className="manufacturer">
            <h4>Premium Roasters Inc.</h4>
            <p>Specializing in artisanal coffee roasting since 1995.</p>
          </div>
          <div className="manufacturer">
            <h4>Global Bean Suppliers</h4>
            <p>Sourcing the finest beans from around the world.</p>
          </div>
          <div className="manufacturer">
            <h4>Eco-Pack Solutions</h4>
            <p>Providing sustainable packaging for our products.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manufacture;
