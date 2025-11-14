import React from 'react';
import './CustomerList.css';

const CustomerList = ({ customers, fetchCustomers, setEditingCustomer }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/customerservice/${id}`, {
        method: 'DELETE',
      });
      fetchCustomers();
    } catch (error) {
      console.error('Error deleting customer:', error);
    }
  };

  return (
    <div className="customer-list-container">
      <h2>Customer Records</h2>

      {customers.length === 0 ? (
        <p className="no-data">No customers available.</p>
      ) : (
        <div className="customer-grid">
          {customers.map((customer) => (
            <div key={customer.id} className="customer-card">
              <div className="customer-header">
                <h3>{customer.name}</h3>
              </div>

              <div className="customer-details">
                <p><strong>ID:</strong> {customer.id}</p>
                <p><strong>Order ID:</strong> {customer.orderId}</p>
                <p><strong>Phone:</strong> {customer.phone}</p>
                <p><strong>Email:</strong> {customer.email}</p>
                <p><strong>Address:</strong> {customer.address}</p>
                <p><strong>City:</strong> {customer.city}</p>
              </div>

              <div className="card-buttons">
                <button className="edit-btn" onClick={() => setEditingCustomer(customer)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => handleDelete(customer.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerList;
