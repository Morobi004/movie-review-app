import React, { useState } from 'react';
import { Container, Form, Button, Row, Col, FloatingLabel, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { addMovie } from '../services/firebaseService';

const AddMovie = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    description: '',
    releaseYear: new Date().getFullYear(),
    director: '',
    image: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await addMovie(formData);
      setShowAlert(true);
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error adding movie:', error);
      setError('Failed to add movie. Please try again.');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const genres = ['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Fantasy', 'Animation', 'Documentary', 'Other'];

  return (
    <Container className="dashboard-container my-4">
      <Row className="justify-content-center">
        <Col lg={8}>
          <div className="text-center mb-5">
            <h1>Add New Movie</h1>
            <p className="text-muted">Share your favorite movie with the Dossy community</p>
          </div>

          {showAlert && (
            <Alert variant="success" className="mb-4">
              ✅ Movie added successfully! Redirecting to dashboard...
            </Alert>
          )}

          {error && (
            <Alert variant="danger" className="mb-4">
              ❌ {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit} className="bg-light p-4 rounded">
            <Row className="g-3">
              <Col md={6}>
                <FloatingLabel label="Movie Title">
                  <Form.Control
                    type="text"
                    name="title"
                    placeholder="Movie Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </FloatingLabel>
              </Col>

              <Col md={6}>
                <FloatingLabel label="Genre">
                  <Form.Select
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Genre</option>
                    {genres.map(genre => (
                      <option key={genre} value={genre}>{genre}</option>
                    ))}
                  </Form.Select>
                </FloatingLabel>
              </Col>

              <Col md={6}>
                <FloatingLabel label="Release Year">
                  <Form.Control
                    type="number"
                    name="releaseYear"
                    placeholder="Release Year"
                    min="1900"
                    max={new Date().getFullYear() + 5}
                    value={formData.releaseYear}
                    onChange={handleChange}
                    required
                  />
                </FloatingLabel>
              </Col>

              <Col md={6}>
                <FloatingLabel label="Director">
                  <Form.Control
                    type="text"
                    name="director"
                    placeholder="Director"
                    value={formData.director}
                    onChange={handleChange}
                    required
                  />
                </FloatingLabel>
              </Col>

              <Col xs={12}>
                <FloatingLabel label="Movie Poster URL">
                  <Form.Control
                    type="url"
                    name="image"
                    placeholder="Poster Image URL"
                    value={formData.image}
                    onChange={handleChange}
                  />
                </FloatingLabel>
                <Form.Text className="text-muted">
                  Provide a URL for the movie poster image
                </Form.Text>
              </Col>

              <Col xs={12}>
                <FloatingLabel label="Description">
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="description"
                    placeholder="Describe the movie plot, characters, and what makes it special..."
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </FloatingLabel>
              </Col>

              <Col xs={12}>
                <div className="d-grid gap-2">
                  <Button type="submit" size="lg" className="btn-primary-custom">
                    🎬 Add Movie
                  </Button>
                </div>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default AddMovie;