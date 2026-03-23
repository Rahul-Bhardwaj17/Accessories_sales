import React, { useState } from 'react';
import TopNavBar from '../components/TopNavBar';
import { useAuth } from '../context/AuthContext';
import { SALES, ACCESSORY_TYPES } from '../data/mockData';
import { Plus, ListChecks } from 'lucide-react';

const ServiceCenterDashboard = () => {
  const { user } = useAuth();
  
  // Local state for sales since we don't have a backend
  const [sales, setSales] = useState(SALES.filter(s => s.centerId === user.id));
  
  // Form state
  const [accessoryId, setAccessoryId] = useState(ACCESSORY_TYPES[0].id);
  const [quantity, setQuantity] = useState(1);

  const handleAddSale = (e) => {
    e.preventDefault();
    const type = ACCESSORY_TYPES.find(a => a.id === accessoryId);
    
    const newSale = {
      id: `s_new_${Date.now()}`,
      centerId: user.id,
      accessory: type.name,
      quantity: parseInt(quantity, 10),
      price: type.price,
      date: new Date().toISOString().split('T')[0]
    };

    setSales([newSale, ...sales]);
    // Reset form
    setQuantity(1);
  };

  const totalCenterRevenue = sales.reduce((acc, sale) => acc + (sale.quantity * sale.price), 0);
  const totalCenterItems = sales.reduce((acc, sale) => acc + sale.quantity, 0);

  return (
    <div style={{ padding: '2rem 0' }}>
      <TopNavBar title="Service Center Dashboard" />

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass glass-card">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Your Total Sales</p>
          <h3 style={{ color: 'var(--accent-success)' }}>${totalCenterRevenue.toLocaleString()}</h3>
        </div>
        <div className="glass glass-card">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Accessories Sold</p>
          <h3>{totalCenterItems} Units</h3>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Log Sale Form */}
        <div className="glass glass-card" style={{ height: 'fit-content' }}>
          <div className="flex items-center gap-4" style={{ marginBottom: '1.5rem' }}>
            <Plus size={20} color="var(--primary-color)" />
            <h3 style={{ margin: 0 }}>Log New Sale</h3>
          </div>
          <form onSubmit={handleAddSale}>
            <div className="input-group">
              <label>Accessory Type</label>
              <select 
                className="glass-input" 
                value={accessoryId}
                onChange={(e) => setAccessoryId(e.target.value)}
              >
                {ACCESSORY_TYPES.map(a => (
                  <option key={a.id} value={a.id} style={{ color: 'black' }}>
                    {a.name} - ${a.price}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="input-group">
              <label>Quantity</label>
              <input 
                type="number" 
                min="1" 
                className="glass-input" 
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required 
              />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Confirm Sale
            </button>
          </form>
        </div>

        {/* Recent Sales Table */}
        <div className="glass glass-card">
          <div className="flex items-center gap-4" style={{ marginBottom: '1.5rem' }}>
            <ListChecks size={20} color="var(--primary-color)" />
            <h3 style={{ margin: 0 }}>Recent Sales Logs</h3>
          </div>
          
          <div style={{ overflowX: 'auto' }}>
            <table className="glass-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {sales.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                      No sales recorded yet.
                    </td>
                  </tr>
                ) : (
                  sales.map(s => (
                    <tr key={s.id}>
                      <td>{s.date}</td>
                      <td style={{ fontWeight: '500' }}>{s.accessory}</td>
                      <td>{s.quantity}</td>
                      <td style={{ color: 'var(--accent-success)' }}>${(s.quantity * s.price).toLocaleString()}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServiceCenterDashboard;
