import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000';

function App() {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const response = await fetch(`${API_URL}/images`);
      const data = await response.json();
      setImages(data);
    } catch (err) {
      setError('Failed to fetch images');
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 3 * 1024 * 1024) {
      setError('File size must be less than 3MB');
      return;
    }

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      setError('Only JPEG and PNG images are allowed');
      return;
    }

    setError('');
    setUploading(true);
    setUploadProgress(0);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const progress = Math.round((e.loaded / e.total) * 100);
          setUploadProgress(progress);
        }
      });

      xhr.addEventListener('load', () => {
        if (xhr.status === 201) {
          setUploadProgress(100);
          fetchImages();
          setTimeout(() => {
            setUploading(false);
            setUploadProgress(0);
          }, 500);
        } else {
          setError('Upload failed');
          setUploading(false);
        }
      });

      xhr.addEventListener('error', () => {
        setError('Upload failed');
        setUploading(false);
      });

      xhr.open('POST', `${API_URL}/upload`);
      xhr.send(formData);
    } catch (err) {
      setError('Upload failed');
      setUploading(false);
    }

    e.target.value = '';
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/images/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setImages(images.filter(img => img.id !== id));
      } else {
        setError('Failed to delete image');
      }
    } catch (err) {
      setError('Failed to delete image');
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>Mini Image Gallery</h1>
      </header>

      <div className="container">
        <div className="upload-section">
          <label htmlFor="file-input" className="upload-button">
            {uploading ? 'Uploading...' : 'Upload Image'}
          </label>
          <input
            id="file-input"
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFileUpload}
            disabled={uploading}
            style={{ display: 'none' }}
          />

          {uploading && (
            <div className="progress-container">
              <div className="progress-bar" style={{ width: `${uploadProgress}%` }}>
                {uploadProgress}%
              </div>
            </div>
          )}

          {error && <div className="error">{error}</div>}
        </div>

        <div className="gallery">
          {images.length === 0 ? (
            <p className="empty-message">No images uploaded yet</p>
          ) : (
            images.map((image) => (
              <div key={image.id} className="gallery-item">
                <img
                  src={`${API_URL}/images/${image.id}`}
                  alt={image.filename}
                  loading="lazy"
                />
                <div className="image-info">
                  <span className="filename">{image.filename}</span>
                  <button
                    onClick={() => handleDelete(image.id)}
                    className="delete-button"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
