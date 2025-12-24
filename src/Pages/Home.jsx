import React from 'react'
import  '../components/Card.css'
const Card  = () => {
  const imageStyle = {
    width: '100%',
    height: '250px',
    objectFit: 'cover',
    
  };

  return (
    
    <div className='card'>
        <h2 style={{color:"yellow"}}>Welcome to Our Coffee Shop</h2>
        <p style={{color:"white", fontSize:"18px", textAlign:"center"}}>Discover the perfect blend of aroma, taste, and ambiance</p>
<div class="row row-cols-1 row-cols-md-3 g-4  ">
  <div class="col">
    <div class="card h-100">
      <img src="c2.jpg" class="card-img-top" alt="" style={imageStyle}></img>
      <div class="card-body">
        <h5 class="card-title">Premium Espresso</h5>
        <p class="card-text">Experience our signature espresso made from the finest Arabica beans, roasted to perfection for that rich, bold flavor you crave.</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card h-100">
      <img src="c3.jpg" class="card-img-top" alt="" style={imageStyle}></img>
      <div class="card-body">
        <h5 class="card-title">Artisan Pastries</h5>
        <p class="card-text">Indulge in our freshly baked croissants, muffins, and cakes made daily with organic ingredients and a touch of love.</p>
      </div>
    </div>
  </div>
  <div class="col">
    <div class="card h-100">
      <img src="c4.jpg" class="card-img-top" alt="" style={imageStyle}></img>
      <div class="card-body">
        <h5 class="card-title">Cozy Atmosphere</h5>
        <p class="card-text">Relax in our warm, inviting space perfect for work, meetings, or simply enjoying a moment of peace with your favorite brew.</p>
      </div>
    </div>
  </div>
  <div class="col">

  </div>
</div>
    </div>
  )
}

export default Card