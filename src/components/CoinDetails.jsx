import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Loader from './Loader';
import Header from './Header';
import CoinChart from './CoinChart';
import { BiSolidUpArrow, BiSolidDownArrow } from "react-icons/bi";
import { IoPulseOutline } from "react-icons/io5";
import { Baseurl } from './baseUrl';
import './coinDetail.css';

const CoinDetails = () => {
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const [currency, setCurrency] = useState('usd');
  const [days, setDays] = useState(1);
  const currencySymbol = currency === 'usd' ? '$' : '€';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(`${Baseurl}/coins/${id}`);
        setCoin(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setError('Failed to fetch coin data');
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (!coin) {
    return <div>No coin data available</div>;
  }

  const profit = coin.market_data?.price_change_percentage_24h > 0;

  return (
    <>
      <Header />
      <div className='coin-detail'>
        <div className='coin-info'>
          <div className='btn'>
            <button onClick={() => setCurrency('eur')}>EURO</button>
            <button onClick={() => setCurrency('usd')}>USD</button>
          </div>
          <div className="coin-image">
            {coin.image && <img height={"150px"} src={coin.image.large} alt={coin.name} />}
          </div>
          <div className="coin-name">
            {coin.name}
          </div>
          <div className="coin-price">
            {currencySymbol} {coin.market_data ? coin.market_data.current_price[currency] : 'N/A'}
          </div>
          <div className="coin-profit">
            {profit ? <BiSolidUpArrow color='green' /> : <BiSolidDownArrow color='red' />}
            {days === 1 && coin.market_data ? `${coin.market_data.price_change_percentage_24h.toFixed(2)} %` :
             days === 30 && coin.market_data ? `${coin.market_data.price_change_percentage_30d.toFixed(2)} %` :
             coin.market_data ? `${coin.market_data.price_change_percentage_1y.toFixed(2)} %` : 'N/A'}
          </div>
          <div className='market-rank'>
            <IoPulseOutline color='orange' />
            #{coin.market_cap_rank}
          </div>
          <div className='coin-desc'>
            <p>{coin.description.en.split('.')[0]}</p>
          </div>
        </div>
        <div className='chart'>
          <CoinChart currency={currency} days={days} setDays={setDays} />
        </div>
        
      </div>
    </>
  );
};

export default CoinDetails;
