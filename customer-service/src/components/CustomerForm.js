import React, { useState, useEffect } from 'react';
import './CustomerForm.css';

const CustomerForm = ({ fetchCustomers, editingCustomer, setEditingCustomer }) => {
  // ✅ Define all 7 variables (same as backend)
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  // ✅ If editing, fill the form with existing customer data
  useEffect(() => {
    if (editingCustomer) {
      setId(editingCustomer.id);
      setName(editingCustomer.name);
      setOrderId(editingCustomer.orderId);
      setPhone(editingCustomer.phone);
      setEmail(editingCustomer.email);
      setAddress(editingCustomer.address);
      setCity(editingCustomer.city);
    } else {
      setId('');
      setName('');
      setOrderId('');
      setPhone('');
      setEmail('');
      setAddress('');
      setCity('');
    }
  }, [editingCustomer]);

  // ✅ Handle form submit (POST or PUT)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const customer = { id, name, orderId, phone, email, address, city };

    try {
      if (editingCustomer) {
        // Update customer
        await fetch(`http://localhost:8080/customerservice/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer),
        });
      } else {
        // Add new customer
        await fetch('http://localhost:8080/customerservice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(customer),
        });
      }

      // Refresh data and reset form
      fetchCustomers();
      setEditingCustomer(null);
      setId('');
      setName('');
      setOrderId('');
      setPhone('');
      setEmail('');
      setAddress('');
      setCity('');
    } catch (error) {
      console.error('Error saving customer:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCustomer ? 'Edit Customer' : 'Add Customer'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Customer ID"
          required
          disabled={!!editingCustomer}
        />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Customer Name"
          required
        />
        <input
          type="number"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Order ID"
          required
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
          required
        />
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          required
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          required
        />
        <button type="submit">
          {editingCustomer ? 'Update Customer' : 'Add Customer'}
        </button>
      </form>
    </div>
  );
};

export default CustomerForm;
