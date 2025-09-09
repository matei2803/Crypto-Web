import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Baseurl } from './baseUrl';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import Loader from './Loader';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const CoinChart = ({ currency, days, setDays }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);  
  const { id } = useParams();

  const CoinChartData = async () => {
    setError(null);  
    try {
      const { data } = await axios.get(`${Baseurl}/coins/${id}/market_chart?vs_currency=${currency}&days=${days}`);
      setChartData(data.prices);
      setLoading(false); 
    } catch (err) {
      console.error("Failed to fetch chart data:", err);
      setError('Failed to fetch chart data. Please try again later.');
      setLoading(false);
    }
  };

  useEffect(() => {
    CoinChartData();
  }, [currency, id, days]);

  const myData = {
    labels: chartData.map((value, index) => {
      const date = new Date(value[0]);
      return `${index}: ${days === 1 ? date.toLocaleTimeString() : date.toLocaleDateString()}`;
    }),
    datasets: [
      {
        label: `Price in Past ${days} Days in ${currency}`,
        data: chartData.map((value, index) => value[1]),
        borderColor: 'orange',
        borderWidth: 3
      }
    ]
  };

  return (
    <>
      {loading && <Loader />}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {chartData.length > 0 && (
        <div>
          <Line data={myData} options={{
            elements: {
              point: {
                radius: 1,
              }
            }
          }} style={{ marginTop: "5rem", width: "60rem" }} />
          <div className='btn' style={{ marginTop: "30px" }}>
            <button onClick={() => setDays(1)}>24 Hours</button>
            <button onClick={() => setDays(30)}>1 Month</button>
            <button onClick={() => setDays(365)}>1 Year</button>
          </div>
        </div>
      )}
    </>
  );
};

export default CoinChart;
