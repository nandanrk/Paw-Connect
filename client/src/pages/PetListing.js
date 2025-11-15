import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import './PetListing.css';

const PetListing = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    species: '',
    status: 'Available',
    search: '',
  });
  const isLoggedIn = localStorage.getItem('token');

  useEffect(() => {
    fetchPets();
  }, [filter]);

  const fetchPets = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filter.species) params.append('species', filter.species);
      if (filter.status) params.append('status', filter.status);
      if (filter.search) params.append('search', filter.search);

      const response = await api.get(`/pets?${params.toString()}`);
      setPets(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching pets:', error);
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilter({ ...filter, [e.target.name]: e.target.value });
  };

  return (
    <div className="pet-listing">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Available Pets for Adoption</h1>
          {isLoggedIn ? (
            <Link to="/add-pet" className="btn btn-primary">
              + List a Pet
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Login to List Pet
            </Link>
          )}
        </div>

        <div className="filters">
          <input
            type="text"
            name="search"
            placeholder="Search by name or breed..."
            value={filter.search}
            onChange={handleFilterChange}
            className="form-control"
          />

          <select
            name="species"
            value={filter.species}
            onChange={handleFilterChange}
            className="form-control"
          >
            <option value="">All Species</option>
            <option value="Dog">Dogs</option>
            <option value="Cat">Cats</option>
            <option value="Bird">Birds</option>
            <option value="Rabbit">Rabbits</option>
            <option value="Other">Other</option>
          </select>

          <select
            name="status"
            value={filter.status}
            onChange={handleFilterChange}
            className="form-control"
          >
            <option value="">All Status</option>
            <option value="Available">Available</option>
            <option value="Pending">Pending</option>
            <option value="Adopted">Adopted</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading pets...</div>
        ) : (
          <div className="pets-grid">
            {pets.length > 0 ? (
              pets.map((pet) => (
                <div key={pet._id} className="pet-card">
                  <div className="pet-image-wrapper">
                    <img
                      src={pet.image || 'https://via.placeholder.com/300x200?text=Pet+Photo'}
                      alt={pet.name}
                    />
                    <span className={`status-badge ${pet.status.toLowerCase()}`}>
                      {pet.status}
                    </span>
                  </div>
                  <div className="pet-content">
                    <h3>{pet.name}</h3>
                    <p className="breed">{pet.breed}</p>
                    <div className="pet-meta">
                      <span>🐾 {pet.species}</span>
                      <span>📅 {pet.age} yrs</span>
                      <span>⚥ {pet.gender}</span>
                    </div>
                    <p className="description">
                      {pet.description.substring(0, 100)}...
                    </p>
                    <Link to={`/pet/${pet._id}`} className="btn btn-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-pets">No pets found matching your criteria.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PetListing;
