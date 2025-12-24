import React from 'react';
import '../components/Flavours.css';

const Flavours = () => {
  const flavours = [
    {
      name: 'Espresso',
      description: 'A strong, concentrated coffee shot with a rich, bold flavor.',
      image: '/es.jpg' // Assuming images are in public folder
    },
    {
      name: 'Latte',
      description: 'Smooth and creamy, made with espresso and steamed milk.',
      image: '/la.jpg'
    },
    {
      name: 'Cappuccino',
      description: 'Equal parts espresso, steamed milk, and milk foam.',
      image: '/cap.jpg'
    },
    {
      name: 'Americano',
      description: 'Espresso diluted with hot water for a milder taste.',
      image: '/Ame.jpg'
    },
    {
      name: 'Mocha',
      description: 'A delicious blend of espresso, chocolate, and steamed milk.',
      image: '/mo.jpg'
    },
    {
      name: 'Macchiato',
      description: 'Espresso with a small amount of milk foam on top.',
      image: '/mach.jpg'
    }
  ];

  return (
    <div className="flavours-container">
      <h1>Our Coffee Flavours</h1>
      <p>Discover the rich variety of coffee flavours we offer. Each one is crafted to perfection.</p>

      <div className="flavours-grid">
        {flavours.map((flavour, index) => (
          <div key={index} className="flavour-card">
            <img src={flavour.image} alt={flavour.name} className="flavour-image" />
            <h3>{flavour.name}</h3>
            <p>{flavour.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Flavours;
