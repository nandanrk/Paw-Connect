import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [adoptions, setAdoptions] = useState([]);
  const [myPets, setMyPets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    
    fetchUserData();
    fetchAdoptions();
    fetchMyPets();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await api.get('/auth/user');
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching user:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
    }
  };

  const fetchAdoptions = async () => {
    try {
      const response = await api.get('/adoption/user');
      setAdoptions(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching adoptions:', error);
      setLoading(false);
    }
  };

  const fetchMyPets = async () => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
      const response = await api.get('/pets');
      const userPets = response.data.filter(pet => pet.listedBy === currentUser.id);
      setMyPets(userPets);
    } catch (error) {
      console.error('Error fetching my pets:', error);
    }
  };

  const handleDeletePet = async (petId) => {
    if (!window.confirm('Are you sure you want to delete this pet?')) {
      return;
    }

    try {
      await api.delete(`/pets/${petId}`);
      alert('Pet deleted successfully!');
      fetchMyPets();
    } catch (error) {
      console.error('Error deleting pet:', error);
      alert('Error deleting pet. Please try again.');
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'Approved': return 'status-approved';
      case 'Pending': return 'status-pending';
      case 'Rejected': return 'status-rejected';
      default: return '';
    }
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome, {user?.name || 'User'}!</h1>
          <p>Manage your adoption applications and account</p>
        </div>

        <div className="dashboard-content">
          {/* User Info Card */}
          <div className="dashboard-card">
            <h2>Account Information</h2>
            <div className="user-info">
              <div className="info-row">
                <strong>Name:</strong>
                <span>{user?.name}</span>
              </div>
              <div className="info-row">
                <strong>Email:</strong>
                <span>{user?.email}</span>
              </div>
              <div className="info-row">
                <strong>Member Since:</strong>
                <span>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
              </div>
            </div>
          </div>

          {/* Adoption Applications */}
          <div className="dashboard-card">
            <h2>My Adoption Applications</h2>
            {loading ? (
              <p>Loading applications...</p>
            ) : adoptions.length > 0 ? (
              <div className="adoptions-list">
                {adoptions.map((adoption) => (
                  <div key={adoption._id} className="adoption-item">
                    <div className="adoption-pet-info">
                      <img 
                        src={adoption.pet?.image || 'https://via.placeholder.com/100'} 
                        alt={adoption.pet?.name}
                      />
                      <div>
                        <h3>{adoption.pet?.name}</h3>
                        <p>{adoption.pet?.breed} - {adoption.pet?.species}</p>
                        <p className="adoption-date">
                          Applied: {new Date(adoption.submittedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className={`adoption-status ${getStatusClass(adoption.status)}`}>
                      {adoption.status}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-adoptions">
                <p>You haven't submitted any adoption applications yet.</p>
                <button onClick={() => navigate('/pet-listing')} className="btn btn-primary">
                  Browse Pets
                </button>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="dashboard-card">
            <h2>Quick Actions</h2>
            <div className="quick-actions">
              <button onClick={() => navigate('/add-pet')} className="btn btn-primary">
                List a Pet for Adoption
              </button>
              <button onClick={() => navigate('/my-pet-requests')} className="btn btn-primary">
                View Adoption Requests
              </button>
              <button onClick={() => navigate('/pet-listing')} className="btn btn-secondary">
                Browse Available Pets
              </button>
              <button onClick={() => navigate('/contact-us')} className="btn btn-secondary">
                Contact Support
              </button>
            </div>
          </div>

          {/* My Listed Pets */}
          <div className="dashboard-card">
            <h2>My Listed Pets</h2>
            {myPets.length > 0 ? (
              <div className="my-pets-grid">
                {myPets.map((pet) => (
                  <div key={pet._id} className="my-pet-card">
                    <img 
                      src={pet.image || 'https://via.placeholder.com/150'} 
                      alt={pet.name}
                      onClick={() => navigate(`/pet/${pet._id}`)}
                    />
                    <div className="my-pet-info">
                      <h3>{pet.name}</h3>
                      <p>{pet.breed}</p>
                      <span className={`status-badge ${pet.status.toLowerCase()}`}>
                        {pet.status}
                      </span>
                    </div>
                    <div className="my-pet-actions">
                      <button 
                        onClick={() => navigate(`/pet/${pet._id}`)} 
                        className="btn btn-secondary btn-sm"
                      >
                        View
                      </button>
                      <button 
                        onClick={() => handleDeletePet(pet._id)} 
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-adoptions">
                <p>You haven't listed any pets yet.</p>
                <button onClick={() => navigate('/add-pet')} className="btn btn-primary">
                  List a Pet
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
