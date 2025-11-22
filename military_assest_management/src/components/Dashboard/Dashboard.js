import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    openingBalance: 0,
    closingBalance: 0,
    netMovement: {
      purchases: 0,
      transfersIn: 0,
      transfersOut: 0,
      total: 0
    },
    assignedAssets: 0,
    expendedAssets: 0,
    recentTransfers: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showNetMovementDetails, setShowNetMovementDetails] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'thisMonth',
    baseId: '',
    equipmentType: ''
  });
  const [availableBases, setAvailableBases] = useState([]);
  const navigate = useNavigate();

  const equipmentTypes = [
    'All Types',
    'Small Arms',
    'Heavy Weapons',
    'Combat Vehicles',
    'Ammunition',
    'Protective Gear',
    'Communication Equipment'
  ];

  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await axios.get('/api/dashboard/', {
        params: filters
      });
      setDashboardData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }, [filters]);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const basesResponse = await axios.get('/api/bases/');
        setAvailableBases(basesResponse.data);

        await fetchDashboardData();
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [fetchDashboardData]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const applyFilters = () => {
    setLoading(true);
    fetchDashboardData().finally(() => setLoading(false));
  };

  const resetFilters = () => {
    setFilters({
      dateRange: 'thisMonth',
      baseId: '',
      equipmentType: ''
    });
  };

  const navigateToSection = (section) => {
    navigate(`/${section}`);
  };

  if (loading) {
    return (
      <div className="loading-overlay">
        <div className="loading-spinner"></div>
        <p>Loading dashboard data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        <h3>Error Loading Dashboard</h3>
        <p>{error}</p>
        <button onClick={fetchDashboardData}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Military Asset Command Dashboard</h1>
        <p className="last-updated">Last Updated: {new Date().toLocaleString()}</p>
      </header>

      <section className="filter-section">
        <h2>Asset Tracking Filters</h2>
        <div className="filter-controls">
          <div className="filter-group">
            <label>Time Period:</label>
            <select name="dateRange" value={filters.dateRange} onChange={handleFilterChange}>
              <option value="today">Today</option>
              <option value="thisWeek">This Week</option>
              <option value="thisMonth">This Month</option>
              <option value="thisQuarter">This Quarter</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Military Base:</label>
            <select name="baseId" value={filters.baseId} onChange={handleFilterChange}>
              <option value="">All Bases</option>
              {availableBases.map((base) => (
                <option key={base.id} value={base.id}>
                  {base.name} ({base.code})
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Equipment Type:</label>
            <select name="equipmentType" value={filters.equipmentType} onChange={handleFilterChange}>
              {equipmentTypes.map((type) => (
                <option key={type} value={type === 'All Types' ? '' : type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-buttons">
            <button onClick={applyFilters} className="apply-btn">Apply Filters</button>
            <button onClick={resetFilters} className="reset-btn">Reset Filters</button>
          </div>
        </div>
      </section>

      <section className="metrics-section">
        <div className="metric-card balance-card">
          <h3>Opening Inventory</h3>
          <p className="metric-value">{dashboardData.openingBalance}</p>
          <p className="metric-label">Total Assets at Period Start</p>
        </div>

        <div className="metric-card balance-card">
          <h3>Closing Inventory</h3>
          <p className="metric-value">{dashboardData.closingBalance}</p>
          <p className="metric-label">Total Assets at Period End</p>
        </div>

        <div className="metric-card movement-card clickable" onClick={() => setShowNetMovementDetails(!showNetMovementDetails)}>
          <h3>Net Movement</h3>
          <p className="metric-value">{dashboardData.netMovement.total}</p>
          <p className="metric-label">Purchases + Transfers In - Transfers Out</p>
        </div>

        <div className="metric-card">
          <h3>Assigned Assets</h3>
          <p className="metric-value">{dashboardData.assignedAssets}</p>
          <p className="metric-label">Currently Deployed to Personnel</p>
          <button onClick={() => navigateToSection('assignments')} className="action-btn">View Assignments</button>
        </div>

        <div className="metric-card">
          <h3>Expended Assets</h3>
          <p className="metric-value">{dashboardData.expendedAssets}</p>
          <p className="metric-label">Consumed/Destroyed Assets</p>
        </div>
      </section>

      {showNetMovementDetails && (
        <section className="movement-details">
          <h3>Net Movement Breakdown</h3>
          <div className="movement-grid">
            <div className="detail-card">
              <h4>Purchases</h4>
              <p>{dashboardData.netMovement.purchases}</p>
              <button onClick={() => navigateToSection('purchases')} className="detail-btn">View All</button>
            </div>
            <div className="detail-card">
              <h4>Transfers In</h4>
              <p>{dashboardData.netMovement.transfersIn}</p>
            </div>
            <div className="detail-card">
              <h4>Transfers Out</h4>
              <p>{dashboardData.netMovement.transfersOut}</p>
              <button onClick={() => navigateToSection('transfers')} className="detail-btn">View All</button>
            </div>
          </div>
        </section>
      )}

      <section className="recent-activity">
        <h2>Recent Asset Transfers</h2>
        <table className="activity-table">
          <thead>
            <tr>
              <th>Date/Time</th>
              <th>Transfer ID</th>
              <th>From Base</th>
              <th>To Base</th>
              <th>Asset Type</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {dashboardData.recentTransfers.map((transfer) => (
              <tr key={transfer.id}>
                <td>{new Date(transfer.timestamp).toLocaleString()}</td>
                <td>{transfer.referenceNumber}</td>
                <td>{transfer.fromBase}</td>
                <td>{transfer.toBase}</td>
                <td>{transfer.assetType}</td>
                <td>{transfer.quantity}</td>
                <td><span className={`status-${transfer.status.toLowerCase()}`}>{transfer.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={() => navigateToSection('transfers')} className="view-all-btn">View All Transfers →</button>
      </section>

      <section className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <button onClick={() => navigateToSection('purchases/new')} className="action-button primary">Record New Purchase</button>
          <button onClick={() => navigateToSection('transfers/new')} className="action-button secondary">Initiate Transfer</button>
          <button onClick={() => navigateToSection('assignments/new')} className="action-button tertiary">Assign Asset</button>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
