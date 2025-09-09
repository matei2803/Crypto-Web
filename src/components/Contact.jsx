import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import './contact.css'; 

const containerStyle = {
  width: '400px',
  height: '400px'
};

const center = {
  lat: -34.397,
  lng: 150.644
};

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Name:', name, 'Email:', email, 'Message:', message);
    alert('Thank you for contacting us!');
  };

  return (
    <>
      <Header />
      <div className="contact-form-container">
        <h1>Contact Us</h1>
        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit">Send Message</button>
        </form>
        <div className="contact-details">
          <h2>Our Location</h2>
          <p>123 Crypto Street, Blockchain City, CB 1001</p>
          <p>Phone: +1 234 567 890</p>
          <p>Email: contact@cryptonow.com</p>
          <h2>Map</h2>
        </div>
        
        <LoadScript googleMapsApiKey='AIzaSyCkLjEiLaeD-ziomQlajIZe63tK75VO0FM'>
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={10}
          >
            <Marker position={center} />
          </GoogleMap>
        </LoadScript>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
