import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: 'Himatnagar',
    pizzaType: 'Margherita',
    quantity: 1
  });

  const pizzas = [
    { name: 'Margherita', price: 149 },
    { name: 'Pepperoni', price: 149 },
    { name: 'Veggie Supreme', price: 149 },
    { name: 'Chicken BBQ', price: 149 },
    { name: 'Cheese Burst', price: 149 }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  const totalPrice = 149 * formData.quantity;

  if (orderPlaced) {
    return (
      <div style={styles.container}>
        <Head>
          <title>Order Confirmed - Pizza Order</title>
        </Head>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✓</div>
          <h1 style={styles.successTitle}>Order Confirmed!</h1>
          <div style={styles.orderDetails}>
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Phone:</strong> {formData.phone}</p>
            <p><strong>Address:</strong> {formData.address}</p>
            <p><strong>Pizza:</strong> {formData.pizzaType}</p>
            <p><strong>Quantity:</strong> {formData.quantity}</p>
            <p style={styles.total}><strong>Total:</strong> ₹{totalPrice}</p>
          </div>
          <p style={styles.deliveryMsg}>Your pizza will be delivered in 30-40 minutes!</p>
          <button style={styles.newOrderBtn} onClick={() => setOrderPlaced(false)}>
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <Head>
        <title>Pizza Order - Himatnagar</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main style={styles.main}>
        <h1 style={styles.title}>🍕 Order Pizza - ₹149</h1>
        <p style={styles.subtitle}>Delivery to Himatnagar</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Your Name *</label>
            <input
              type="text"
              required
              style={styles.input}
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Enter your name"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Phone Number *</label>
            <input
              type="tel"
              required
              style={styles.input}
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              placeholder="Enter phone number"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Delivery Address *</label>
            <input
              type="text"
              required
              style={styles.input}
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="Enter delivery address"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Choose Pizza *</label>
            <select
              style={styles.select}
              value={formData.pizzaType}
              onChange={(e) => setFormData({...formData, pizzaType: e.target.value})}
            >
              {pizzas.map(pizza => (
                <option key={pizza.name} value={pizza.name}>
                  {pizza.name} - ₹{pizza.price}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Quantity *</label>
            <input
              type="number"
              min="1"
              max="10"
              required
              style={styles.input}
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: parseInt(e.target.value)})}
            />
          </div>

          <div style={styles.totalSection}>
            <h2 style={styles.totalText}>Total: ₹{totalPrice}</h2>
          </div>

          <button type="submit" style={styles.submitBtn}>
            Place Order - Pay on Delivery
          </button>
        </form>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  main: {
    maxWidth: '500px',
    margin: '0 auto',
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '40px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
  },
  title: {
    fontSize: '36px',
    color: '#333',
    textAlign: 'center',
    marginBottom: '10px'
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    fontSize: '18px',
    marginBottom: '30px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333'
  },
  input: {
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    transition: 'border-color 0.3s'
  },
  select: {
    padding: '12px 16px',
    fontSize: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    outline: 'none',
    backgroundColor: 'white',
    cursor: 'pointer'
  },
  totalSection: {
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center'
  },
  totalText: {
    fontSize: '28px',
    color: '#667eea',
    margin: 0
  },
  submitBtn: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '16px',
    fontSize: '18px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    marginTop: '10px'
  },
  successCard: {
    maxWidth: '500px',
    margin: '50px auto',
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '40px',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
  },
  successIcon: {
    width: '80px',
    height: '80px',
    backgroundColor: '#4caf50',
    color: 'white',
    fontSize: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 20px'
  },
  successTitle: {
    fontSize: '32px',
    color: '#333',
    marginBottom: '30px'
  },
  orderDetails: {
    textAlign: 'left',
    backgroundColor: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px',
    fontSize: '16px',
    lineHeight: '2'
  },
  total: {
    fontSize: '20px',
    color: '#667eea',
    marginTop: '10px'
  },
  deliveryMsg: {
    fontSize: '18px',
    color: '#666',
    marginBottom: '20px'
  },
  newOrderBtn: {
    backgroundColor: '#667eea',
    color: 'white',
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer'
  }
};
