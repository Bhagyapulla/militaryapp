import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Transfers.css';

const Transfers = () => {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransfers = async () => {
      try {
        const response = await axios.get('/api/transfers/');
        setTransfers(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransfers();
  }, []);

  if (loading) return <div className="loading">Loading transfers...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="transfers-container">
      <h1>Transfers</h1>
      <table className="transfers-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>From</th>
            <th>To</th>
            <th>Item</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {transfers.map((transfer) => (
            <tr key={transfer.id}>
              <td>{transfer.date}</td>
              <td>{transfer.from}</td>
              <td>{transfer.to}</td>
              <td>{transfer.item}</td>
              <td>{transfer.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Transfers;
