import React, { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import './dashboard.css'; 

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const localData = localStorage.getItem("mydata");
    if (!localData) {
      navigate("/login");
    } else {
      setUser(JSON.parse(localData)); 
    }
  }, [navigate]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Welcome to your Dashboard</h2>
        {user ? (
          <div className="user-info">
            <p><strong>Name:</strong> {user.sname}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>User ID:</strong> {user.Id}</p>
            <Link to="/change">Change Password</Link>
          </div>
        ) : (
          <p>Loading user data...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
