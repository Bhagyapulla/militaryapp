import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AssetForm = () => {
  const [bases, setBases] = useState([]);
  const [formData, setFormData] = useState({
    base_id: '',
    asset_type: '',
    name: '',
    quantity: 0,
    serial_number: '',
    date_acquired: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const fetchBases = async () => {
      try {
        const response = await axios.get('/api/bases/');
        setBases(response.data);
      } catch (error) {
        console.error('Error fetching bases:', error);
      }
    };
    fetchBases();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/military-assets/', formData);
      alert('Asset created successfully!');
      // Reset form or redirect
    } catch (error) {
      console.error('Error creating asset:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="form-container">
      <h2>Add New Military Asset</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Base:</label>
          <select
            name="base_id"
            value={formData.base_id}
            onChange={handleChange}
            required
          >
            <option value="">Select Base</option>
            {bases.map(base => (
              <option key={base.id} value={base.id}>
                {base.name} ({base.code})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Asset Type:</label>
          <select
            name="asset_type"
            value={formData.asset_type}
            onChange={handleChange}
            required
          >
            <option value="">Select Type</option>
            <option value="SMALL_ARMS">Small Arms</option>
            <option value="HEAVY_WEAPONS">Heavy Weapons</option>
            <option value="VEHICLES">Combat Vehicles</option>
            <option value="AMMUNITION">Ammunition</option>
            <option value="GEAR">Protective Gear</option>
            <option value="COMMS">Communication Equipment</option>
          </select>
        </div>

        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Quantity:</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Serial Number:</label>
          <input
            type="text"
            name="serial_number"
            value={formData.serial_number}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Date Acquired:</label>
          <input
            type="date"
            name="date_acquired"
            value={formData.date_acquired}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Create Asset
        </button>
      </form>
    </div>
  );
};

export default AssetForm;
