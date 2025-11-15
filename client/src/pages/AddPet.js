import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './AddPet.css';

const AddPet = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    species: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    size: 'Medium',
    color: '',
    description: '',
    image: '',
    vaccinated: false,
    neutered: false,
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImageChange = (file) => {
    if (file && file.type.startsWith('image/')) {
      // Check file size (limit to 2MB)
      if (file.size > 2 * 1024 * 1024) {
        alert('Image size must be less than 2MB. Please choose a smaller image.');
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a valid image file');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageChange(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleImageChange(e.target.files[0]);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add a pet');
      navigate('/login');
      return;
    }

    try {
      // Use the base64 image preview if available, otherwise use placeholder
      let imageUrl = imagePreview || formData.image || 'https://via.placeholder.com/400x300?text=Pet+Photo';

      const petData = {
        ...formData,
        image: imageUrl,
      };

      console.log('Submitting pet data...', { ...petData, image: imageUrl ? 'Image data present' : 'No image' });
      const response = await api.post('/pets', petData);
      console.log('Pet added successfully:', response.data);
      setSuccess(true);
      setTimeout(() => {
        navigate('/pet-listing');
      }, 2000);
    } catch (error) {
      console.error('Error adding pet:', error);
      console.error('Error details:', error.response?.data);
      setError(error.response?.data?.msg || 'Failed to add pet. Please try again.');
    }
  };

  return (
    <div className="add-pet">
      <div className="container">
        <div className="add-pet-container">
          <h1>List a Pet for Adoption</h1>
          <p className="subtitle">Help a furry friend find their forever home</p>

          {error && <div className="error-message">{error}</div>}
          {success && (
            <div className="success-message">
              Pet added successfully! Redirecting to pet listings...
            </div>
          )}

          <form onSubmit={handleSubmit} className="add-pet-form">
            <div className="form-row">
              <div className="form-group">
                <label>Pet Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="form-control"
                  placeholder="e.g., Max, Luna"
                />
              </div>

              <div className="form-group">
                <label>Species *</label>
                <select
                  name="species"
                  value={formData.species}
                  onChange={handleChange}
                  required
                  className="form-control"
                >
                  <option value="Dog">Dog</option>
                  <option value="Cat">Cat</option>
                  <option value="Bird">Bird</option>
                  <option value="Rabbit">Rabbit</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Breed *</label>
                <input
                  type="text"
                  name="breed"
                  value={formData.breed}
                  onChange={handleChange}
                  required
                  className="form-control"
                  placeholder="e.g., Golden Retriever, Siamese"
                />
              </div>

              <div className="form-group">
                <label>Age (years) *</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min="0"
                  max="30"
                  className="form-control"
                  placeholder="e.g., 3"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className="form-control"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              <div className="form-group">
                <label>Size *</label>
                <select
                  name="size"
                  value={formData.size}
                  onChange={handleChange}
                  required
                  className="form-control"
                >
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
              </div>

              <div className="form-group">
                <label>Color *</label>
                <input
                  type="text"
                  name="color"
                  value={formData.color}
                  onChange={handleChange}
                  required
                  className="form-control"
                  placeholder="e.g., Golden, Black"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Pet Image</label>
              <div
                className={`image-dropzone ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {imagePreview ? (
                  <div className="image-preview">
                    <img src={imagePreview} alt="Pet preview" />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="remove-image"
                    >
                      ✕ Remove
                    </button>
                  </div>
                ) : (
                  <div className="dropzone-content">
                    <div className="upload-icon">📷</div>
                    <p>Drag & drop an image here</p>
                    <p className="or-text">or</p>
                    <label htmlFor="file-upload" className="file-upload-label">
                      Browse Files
                    </label>
                    <input
                      id="file-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileInput}
                      style={{ display: 'none' }}
                    />
                    <small>Supports: JPG, PNG, GIF (Max 5MB)</small>
                  </div>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="6"
                className="form-control"
                placeholder="Tell us about this pet's personality, behavior, special needs, etc."
              />
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="vaccinated"
                  checked={formData.vaccinated}
                  onChange={handleChange}
                />
                <span>Vaccinated</span>
              </label>

              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="neutered"
                  checked={formData.neutered}
                  onChange={handleChange}
                />
                <span>Spayed/Neutered</span>
              </label>
            </div>

            <div className="form-actions">
              <button type="button" onClick={() => navigate(-1)} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                List Pet for Adoption
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddPet;
