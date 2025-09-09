import React, { useEffect, useState } from "react";
import axios from 'axios';
import Slider from "react-slick";
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';
import { Baseurl } from "./baseUrl";
import './topCoin.css'; 
import Loader from './Loader';

function TopCoin() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  const [currency, setCurrency] = useState('usd');

  useEffect(() => {
    setLoading(true);
    setError(null); 
    const getCoinsData = async () => {
      try {
        const { data } = await axios.get(`${Baseurl}/coins/markets?vs_currency=${currency}`);
        setCoins(data.slice(0, 48));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError('Failed to load coins data. Please try again later.');
        setLoading(false);
      }
    };
    getCoinsData();
  }, [currency]);

  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "100px",  
    slidesToShow: 6,
    speed: 8000,
    rows: 2,
    slidesPerRow: 1,
    slidesToScroll: 4,
    autoplay: true,
    autoplaySpeed: 3, 
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="slider-container">
      <h1>Top 50 cryptocurrencies</h1>
      <Slider {...settings}>
        {coins.map((coin, index) => (
          <div key={index} className="coin-slide"> 
            <h3>{coin.name}</h3>
            <img src={coin.image} alt={coin.name} />
            <p>{`$ ${coin.current_price}`}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default TopCoin;
