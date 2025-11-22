import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Purchases.css';

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const response = await axios.get('/api/purchases/');
        setPurchases(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  if (loading) return <div className="loading">Loading purchases...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="purchases-container">
      <h1>Purchases</h1>
      <table className="purchases-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Item</th>
            <th>Quantity</th>
            <th>Cost</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map((purchase) => (
            <tr key={purchase.id}>
              <td>{purchase.date}</td>
              <td>{purchase.item}</td>
              <td>{purchase.quantity}</td>
              <td>{purchase.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Purchases;
