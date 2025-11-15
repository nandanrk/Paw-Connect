import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './PetDetails.css';

const PetDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAdoptionForm, setShowAdoptionForm] = useState(false);
  const [formData, setFormData] = useState({
    reason: '',
    experience: '',
    housing: '',
  });
  const isLoggedIn = localStorage.getItem('token');
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const isOwner = pet && currentUser.id === pet.listedBy;

  useEffect(() => {
    fetchPetDetails();
  }, [id]);

  const fetchPetDetails = async () => {
    try {
      const response = await api.get(`/pets/${id}`);
      setPet(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching pet details:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to adopt a pet');
      navigate('/login');
      return;
    }

    // Prevent adopting your own pet
    if (isOwner) {
      alert('You cannot adopt your own pet!');
      return;
    }

    try {
      await api.post('/adoption', {
        petId: pet._id,
        ...formData,
      });
      alert('Adoption application submitted successfully!');
      setShowAdoptionForm(false);
      navigate('/dashboard');
    } catch (error) {
      console.error('Error submitting adoption:', error);
      alert('Error submitting adoption application. Please try again.');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${pet.name}? This action cannot be undone.`)) {
      return;
    }

    try {
      await api.delete(`/pets/${pet._id}`);
      alert('Pet deleted successfully!');
      navigate('/pet-listing');
    } catch (error) {
      console.error('Error deleting pet:', error);
      alert('Error deleting pet. Please try again.');
    }
  };

  if (loading) {
    return <div className="loading">Loading pet details...</div>;
  }

  if (!pet) {
    return <div className="loading">Pet not found</div>;
  }

  return (
    <div className="pet-details">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back to Listings
        </button>

        <div className="pet-details-content">
          <div className="pet-details-image">
            <img
              src={pet.image || 'https://via.placeholder.com/600x400?text=Pet+Photo'}
              alt={pet.name}
            />
          </div>

          <div className="pet-details-info">
            <div className="pet-header">
              <h1>{pet.name}</h1>
              <span className={`status-badge ${pet.status.toLowerCase()}`}>
                {pet.status}
              </span>
            </div>

            <h3 className="pet-breed">{pet.breed}</h3>

            <div className="info-grid">
              <div className="info-item">
                <strong>Species:</strong> {pet.species}
              </div>
              <div className="info-item">
                <strong>Age:</strong> {pet.age} years
              </div>
              <div className="info-item">
                <strong>Gender:</strong> {pet.gender}
              </div>
              <div className="info-item">
                <strong>Size:</strong> {pet.size}
              </div>
              <div className="info-item">
                <strong>Color:</strong> {pet.color}
              </div>
              <div className="info-item">
                <strong>Vaccinated:</strong> {pet.vaccinated ? 'Yes' : 'No'}
              </div>
              <div className="info-item">
                <strong>Neutered:</strong> {pet.neutered ? 'Yes' : 'No'}
              </div>
            </div>

            <div className="pet-full-description">
              <h3>About {pet.name}</h3>
              <p>{pet.description}</p>
            </div>

            {isOwner ? (
              <div className="owner-actions">
                <button
                  onClick={handleDelete}
                  className="btn btn-danger btn-large"
                >
                  🗑️ Delete This Pet
                </button>
                <p className="owner-note">You listed this pet</p>
              </div>
            ) : (
              pet.status === 'Available' && (
                isLoggedIn ? (
                  <button
                    onClick={() => setShowAdoptionForm(!showAdoptionForm)}
                    className="btn btn-primary btn-large"
                  >
                    {showAdoptionForm ? 'Cancel' : 'Adopt Me'}
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/login')}
                    className="btn btn-primary btn-large"
                  >
                    Login to Adopt
                  </button>
                )
              )
            )}
          </div>
        </div>

        {showAdoptionForm && (
          <div className="adoption-form-container">
            <h2>Adoption Application</h2>
            <form onSubmit={handleSubmit} className="adoption-form">
              <div className="form-group">
                <label>Why do you want to adopt {pet.name}?</label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="form-control"
                  placeholder="Tell us why you want to adopt this pet..."
                />
              </div>

              <div className="form-group">
                <label>Pet Ownership Experience</label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  rows="4"
                  className="form-control"
                  placeholder="Describe your experience with pets..."
                />
              </div>

              <div className="form-group">
                <label>Housing Type</label>
                <select
                  name="housing"
                  value={formData.housing}
                  onChange={handleInputChange}
                  required
                  className="form-control"
                >
                  <option value="">Select housing type</option>
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Condo">Condo</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-large">
                Submit Application
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetDetails;
