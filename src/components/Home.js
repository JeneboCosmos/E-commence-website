// src/HomePage.js
import React from 'react';
import './HomeScreen.css'; // Importing the CSS file
import LatestProductsPage from './LatesProductsPage';

const HomePage = () => {
    return (
      <div>
        <div className="homepage">
            <div className="text-container">
                <h1>Welcome to Our Mobile Phone Shop</h1>
                <p>
                    Discover the latest mobile phones at unbeatable prices. 
                    Our shop offers a wide variety of brands and models 
                    to suit every need. Enjoy personalized service and expert 
                    advice from our knowledgeable staff. Explore accessories 
                    that enhance your mobile experience today!
                </p>
                <a href="products" className="cta-button">Get Started</a>
            </div>
            <div className="image-container">
                <img src={require('../assets/ka.PNG')} alt="Support"  className='image'/> 
            </div>
        </div>
        
        <section className='feature'>
                <div className='feature'>
                    <div className='content'>

                        <img src={require('../assets/jan.jpg')} alt="Support"  className='image'/> 
                        <div>
                            <h3>FREE SHIPPING</h3>
                            <p>Fast and reliable delivering</p>
                            
                        </div>

                    </div>
                    <div className='content'>
                        <img src={require('../assets/download.png')} alt="Support"  className='image'/> 
                        <div>
                            <h3>SECURE PAYMENT</h3>
                            <p>The payment method is secure</p>
                            
                        </div>

                    </div>
                    <div className='content'>
                        <img src={require('../assets/ja.png')} alt="Support"  className='image'/> 
                        <div>
                            <h3>HALF YOUR WARRANTY</h3>
                            <p>Protect your products</p>
                            
                        </div>

                    </div>
                    <div className='content'>
                        <img src={require('../assets/jann.jpg')} alt="Support"  className='image'/> 
                        <div>
                            <h3>SUPPORT</h3>
                            <p>If you have any questions</p>
                            
                        </div>

                    </div>

                </div>

            </section>
            <section className='about'>
                <div className='messi'>
                    <div className='imaga'>
                        <img src={require('../assets/appp.jpg')} alt="Support"  className='imag'/> 

                    </div>
                    <div className='text'>
                        <h4>Welcome to Our Mobile Phone Shop</h4>
                        <h1> ABOUT THE SHOP</h1>
                        <p>
                            Discover the latest mobile phones at unbeatable prices. 
                            Our shop offers a wide variety of brands and models 
                            to suit every need. Enjoy personalized service and expert 
                            advice from our knowledgeable staff. Explore accessories 
                            that enhance your mobile experience today!
                        </p>
                        <a href="about" className="cta-button">Learn more</a>

                    </div>

                </div>
            </section>
            <section className="product-categories">
                <div className='boyy'>Latest Products</div>
                <LatestProductsPage />
                <newarrival />
                
     
            </section>


      </div>
        
    );
};

export default HomePage;
