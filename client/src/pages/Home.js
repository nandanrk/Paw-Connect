import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="container hero-content">
            <h1>
              Welcome To<br />
              <span className="highlight">pet adoption</span> platform<br />
              in the world
            </h1>
            <p className="hero-description">
              Welcome to the Pet Adoption platform, Where kids and cute fluffy connect. Discover a sanctuary for love and companionship, our pet adoption platform - dedicated to uniting loving individuals with pets in need of a forever home. At Paw-Connect, we believe in the transformative power of adoption, fostering meaningful connections between people and their new companions. Our user-friendly interface showcases adorable pets.
            </p>
            <div className="hero-buttons">
              <Link to="/pet-listing" className="btn btn-primary">
                Adopt Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-section">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <h3 className="section-subtitle">
            Welcome to Our Pet Adoption Community. Discover the Joy of Rescuing a Furry Friend and
            Join Us in Building Forever Bonds with Loving Companions.
          </h3>
          <p className="about-description">
            Welcome to our pet adoption platform, a haven for compassion and connection. At Paw-Connect, our mission is dedicated to transforming lives through the joy of pet adoption. We believe in the profound bond between humans and animals, and we strive to facilitate meaningful connections between loving individuals with pets in need of a forever home. At Paw-Connect, we believe in the transformative power of adoption, fostering meaningful connections between people and their new companions. Our user-friendly interface showcases adorable pets seeking loving homes, each with a unique story waiting to be heard.
          </p>
          <p className="about-description">
            Each adoption contributes to the broader mission of promoting responsible pet ownership and ensuring the well-being of all involved. At Paw-Connect, our over-arching objective is promoting responsible pet ownership and ensuring the well-being of all involved. Experience the transformative journey of building forever bonds with loving companions. Together, let's create a world where every pet finds a home filled with love and care.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Paw-Connect?</h2>
          <div className="grid grid-3">
            <div className="feature-card">
              <h3>🐾 Wide Selection</h3>
              <p>Browse through hundreds of adorable pets waiting for their forever home.</p>
            </div>
            <div className="feature-card">
              <h3>❤️ Verified Listings</h3>
              <p>All pets are verified and come with complete health records.</p>
            </div>
            <div className="feature-card">
              <h3>🏠 Easy Process</h3>
              <p>Simple and straightforward adoption process with full support.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
