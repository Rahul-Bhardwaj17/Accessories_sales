import React, { useState } from 'react';
import TopNavBar from '../components/TopNavBar';
import { SALES, USERS } from '../data/mockData';
import { DollarSign, Tag, TrendingUp, Users } from 'lucide-react';

const AdminDashboard = () => {
  const [sales] = useState(SALES);
  
  // Calculate Totals
  const totalRevenue = sales.reduce((acc, sale) => acc + (sale.quantity * sale.price), 0);
  const totalItemsSold = sales.reduce((acc, sale) => acc + sale.quantity, 0);
  
  // Sales by center
  const centerSales = USERS.filter(u => u.role === 'SERVICE_CENTER').map(center => {
    const centerData = sales.filter(s => s.centerId === center.id);
    const revenue = centerData.reduce((acc, sale) => acc + (sale.quantity * sale.price), 0);
    const items = centerData.reduce((acc, sale) => acc + sale.quantity, 0);
    return { ...center, revenue, items };
  });

  return (
    <div style={{ padding: '2rem 0' }}>
      <TopNavBar title="Admin Dashboard" />
      
      {/* High Level Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass glass-card flex items-center gap-6">
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '12px' }}>
            <DollarSign size={24} color="var(--accent-success)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Revenue</p>
            <h3>${totalRevenue.toLocaleString()}</h3>
          </div>
        </div>
        <div className="glass glass-card flex items-center gap-6">
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '12px' }}>
            <Tag size={24} color="var(--primary-color)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Accessories Sold</p>
            <h3>{totalItemsSold} Units</h3>
          </div>
        </div>
        <div className="glass glass-card flex items-center gap-6">
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.2)', borderRadius: '12px' }}>
            <TrendingUp size={24} color="var(--accent-danger)" />
          </div>
          <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Active Centers</p>
            <h3>{centerSales.length}</h3>
          </div>
        </div>
      </div>

      {/* Breakdowns */}
      <div className="glass glass-card" style={{ marginBottom: '2rem' }}>
        <div className="flex items-center gap-4" style={{ marginBottom: '1.5rem' }}>
          <Users size={20} color="var(--primary-color)" />
          <h3 style={{ margin: 0 }}>Performance by Service Center</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="glass-table">
            <thead>
              <tr>
                <th>Service Center</th>
                <th>Region</th>
                <th>Units Sold</th>
                <th>Total Revenue</th>
              </tr>
            </thead>
            <tbody>
              {centerSales.map(c => (
                <tr key={c.id}>
                  <td style={{ fontWeight: '500' }}>{c.name}</td>
                  <td>
                    <span style={{ padding: '4px 12px', background: 'rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '0.875rem' }}>
                      {c.region}
                    </span>
                  </td>
                  <td>{c.items}</td>
                  <td style={{ color: 'var(--accent-success)', fontWeight: '600' }}>${c.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
