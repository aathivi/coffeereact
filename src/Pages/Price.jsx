import React from 'react';
import '../components/Price.css';

const Price = () => {
  const pricingPlans = [
    {
      name: 'Basic Brew',
      price: 'Rs.500',
      period: 'per month',
      features: [
        '1 lb of premium coffee beans',
        'Monthly delivery',
        'Basic brewing guide',
        'Email support'
      ]
    },
    {
      name: 'Premium Blend',
      price: 'Rs.900',
      period: 'per month',
      features: [
        '2 lbs of specialty coffee beans',
        'Bi-weekly delivery',
        'Advanced brewing recipes',
        'Priority email support',
        'Exclusive flavor profiles'
      ],
      popular: true
    },
    {
      name: 'Master Roaster',
      price: 'Rs.1500',
      period: 'per month',
      features: [
        '3 lbs of artisanal coffee beans',
        'Weekly delivery',
        'Personalized roasting notes',
        '24/7 phone support',
        'VIP access to new blends',
        'Free brewing equipment'
      ]
    }
  ];

  return (
    <div className="price-container">
      <h1>Our Pricing Plans</h1>
      <p>Choose the perfect coffee subscription for your needs. Fresh beans delivered to your door.</p>

      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && <div className="popular-badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <div className="price">
              <span className="amount">{plan.price}</span>
              <span className="period">{plan.period}</span>
            </div>
            <ul className="features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button className="select-btn" onClick={() => alert(`Selected plan: ${plan.name}`)}>Select Plan</button>
            
          </div>
        ))}
      
      </div>
    </div>
  );
};

export default Price;
