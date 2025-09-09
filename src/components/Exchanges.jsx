import React, { useEffect, useState } from 'react';
import Header from './Header';
import axios from "axios";
import { Baseurl } from './baseUrl';
import Loader from './Loader';
import './Exchanges.css';

const Exchanges = () => {
  const [loading, setLoading] = useState(true);
  const [exchanges, setExchanges] = useState([]);
  const [error, setError] = useState(null); 

  useEffect(() => {
    const getExchangesData = async () => {
      setLoading(true);
      setError(null); 
      try {
        const { data } = await axios.get(`${Baseurl}/exchanges`);
        console.log(data);
        setExchanges(data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch exchange data:', error);
        setError('Failed to load data. Please try again later.'); 
        setLoading(false);
      }
    };

    getExchangesData();
  }, []);

  return (
    <>
      <Header />
      {loading && <Loader />}
      {error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : (
        <div className='exchange-container'>
          <h1 className='title'>Global Exchanges</h1>
          <div className='exchanges-header'>
            <div className='header-item'>Icon</div>
            <div className='header-item'>Exchange Name</div>
            <div className='header-item'>24h Trade Volume (BTC)</div>
            <div className='header-item'>Trust Rank</div>
          </div>
          {exchanges.map((item, i) => (
            <div key={i} className='ex-cards'>
              <div className="image">
                <img height={"80px"} src={item.image} alt={item.name} />
              </div>
              <div className="name">
                {item.name}
              </div>
              <div className="price">
                {item.trade_volume_24h_btc.toLocaleString()} BTC
              </div>
              <div className="rank">
                #{item.trust_score_rank}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Exchanges;
