  import React, { useState, useEffect } from 'react';
  import './App.css';
  import CustomerForm from './components/CustomerForm';
  import CustomerList from './components/CustomerList';

  const App = () => {
    const [customers, setCustomers] = useState([]);
    const [editingCustomer, setEditingCustomer] = useState(null);

    useEffect(() => {
      fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
      try {
        const response = await fetch('http://localhost:8080/customerservice');
        const data = await response.json();

        // ✅ Always show customers sorted by ID ascending
        const sortedData = data.sort((a, b) => a.id - b.id);
        setCustomers(sortedData);
      } catch (error) {
        console.error('Error fetching customers:', error);
      }
    };

    return (
      <div className="App">
        {/* 🌟 Header */}
        <header className="app-header">
          <h1> Customer Management System</h1>
        </header>

        {/* 🧠 Main Content */}
        <main className="app-content">
          <CustomerForm
            fetchCustomers={fetchCustomers}
            editingCustomer={editingCustomer}
            setEditingCustomer={setEditingCustomer}
          />
          <CustomerList
            customers={customers}
            fetchCustomers={fetchCustomers}
            setEditingCustomer={setEditingCustomer}
          />
        </main>

        {/* 🌙 Footer */}
        <footer className="app-footer">
          <p>© {new Date().getFullYear()} Customer Service App | Built  by Thirukumaran</p>
        </footer>
      </div>
    );
  };

  export default App;
