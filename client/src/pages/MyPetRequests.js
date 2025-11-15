import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './MyPetRequests.css';

const MyPetRequests = () => {
  const navigate = useNavigate();
  const [adoptions, setAdoptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchMyPetAdoptions();
  }, []);

  const fetchMyPetAdoptions = async () => {
    try {
      const response = await api.get('/adoption/my-pets');
      setAdoptions(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching adoptions:', error);
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (adoptionId, newStatus) => {
    try {
      await api.put(`/adoption/${adoptionId}`, { status: newStatus });
      alert(`Adoption request ${newStatus.toLowerCase()} successfully!`);
      fetchMyPetAdoptions();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    }
  };

  const filteredAdoptions = adoptions.filter((adoption) => {
    if (filter === 'all') return true;
    return adoption.status === filter;
  });

  const getStatusClass = (status) => {
    switch (status) {
      case 'Approved':
        return 'status-approved';
      case 'Pending':
        return 'status-pending';
      case 'Rejected':
        return 'status-rejected';
      default:
        return '';
    }
  };

  return (
    <div className="my-pet-requests">
      <div className="container">
        <div className="page-header">
          <h1>Adoption Requests for My Pets</h1>
          <p>Manage adoption applications for pets you listed</p>
        </div>

        <div className="filter-tabs">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All ({adoptions.length})
          </button>
          <button
            className={filter === 'Pending' ? 'active' : ''}
            onClick={() => setFilter('Pending')}
          >
            Pending ({adoptions.filter((a) => a.status === 'Pending').length})
          </button>
          <button
            className={filter === 'Approved' ? 'active' : ''}
            onClick={() => setFilter('Approved')}
          >
            Approved ({adoptions.filter((a) => a.status === 'Approved').length})
          </button>
          <button
            className={filter === 'Rejected' ? 'active' : ''}
            onClick={() => setFilter('Rejected')}
          >
            Rejected ({adoptions.filter((a) => a.status === 'Rejected').length})
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading adoption requests...</div>
        ) : filteredAdoptions.length > 0 ? (
          <div className="adoptions-list">
            {filteredAdoptions.map((adoption) => (
              <div key={adoption._id} className="adoption-card">
                <div className="adoption-header">
                  <div className="pet-info">
                    <img
                      src={adoption.pet?.image || 'https://via.placeholder.com/100'}
                      alt={adoption.pet?.name}
                    />
                    <div>
                      <h3>{adoption.pet?.name}</h3>
                      <p>
                        {adoption.pet?.breed} - {adoption.pet?.species}
                      </p>
                    </div>
                  </div>
                  <span className={`status-badge ${getStatusClass(adoption.status)}`}>
                    {adoption.status}
                  </span>
                </div>

                <div className="adoption-details">
                  <div className="detail-section">
                    <h4>Applicant Information</h4>
                    <p>
                      <strong>Name:</strong> {adoption.user?.name || 'N/A'}
                    </p>
                    <p>
                      <strong>Email:</strong> {adoption.user?.email || 'N/A'}
                    </p>
                    <p>
                      <strong>Phone:</strong> {adoption.user?.phone || 'Not provided'}
                    </p>
                  </div>

                  <div className="detail-section">
                    <h4>Application Details</h4>
                    <p>
                      <strong>Housing:</strong> {adoption.housing || 'Not specified'}
                    </p>
                    <p>
                      <strong>Submitted:</strong>{' '}
                      {new Date(adoption.submittedAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="detail-section full-width">
                    <h4>Reason for Adoption</h4>
                    <p className="reason-text">{adoption.reason}</p>
                  </div>

                  {adoption.experience && (
                    <div className="detail-section full-width">
                      <h4>Pet Experience</h4>
                      <p className="reason-text">{adoption.experience}</p>
                    </div>
                  )}
                </div>

                {adoption.status === 'Pending' && (
                  <div className="action-buttons">
                    <button
                      onClick={() => handleStatusUpdate(adoption._id, 'Approved')}
                      className="btn btn-approve"
                    >
                      ✓ Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(adoption._id, 'Rejected')}
                      className="btn btn-reject"
                    >
                      ✗ Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="no-data">
            <p>No adoption requests found.</p>
            <p className="hint">When someone applies to adopt your listed pets, they will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPetRequests;
