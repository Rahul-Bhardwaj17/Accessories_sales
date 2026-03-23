export const USERS = [
  { id: '1', username: 'admin', password: 'password', role: 'ADMIN', name: 'System Administrator' },
  { id: '2', username: 'center1', password: 'password', role: 'SERVICE_CENTER', name: 'Downtown Service Center', region: 'North' },
  { id: '3', username: 'center2', password: 'password', role: 'SERVICE_CENTER', name: 'Uptown Service Center', region: 'South' },
];

export const SALES = [
  { id: 's1', centerId: '2', accessory: 'Dash Cam', quantity: 5, price: 150, date: '2023-10-01' },
  { id: 's2', centerId: '2', accessory: 'Floor Mats', quantity: 10, price: 50, date: '2023-10-02' },
  { id: 's3', centerId: '3', accessory: 'Roof Rack', quantity: 2, price: 300, date: '2023-10-01' },
];

export const ACCESSORY_TYPES = [
  { id: 'a1', name: 'Dash Cam', price: 150 },
  { id: 'a2', name: 'Floor Mats', price: 50 },
  { id: 'a3', name: 'Roof Rack', price: 300 },
  { id: 'a4', name: 'Seat Covers', price: 80 },
  { id: 'a5', name: 'Car Cover', price: 100 },
];
