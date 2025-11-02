import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Image, Badge, Button, Alert } from 'react-bootstrap';
import ReviewForm from '../components/ReviewForm';
import ReviewList from '../components/ReviewList';
import { getMovie, getMovieReviews, addReview, updateReview, deleteReview } from '../services/firebaseService'; // CHANGED: Use getMovie from firebaseService

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReview, setEditingReview] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const loadMovieData = useCallback(async () => {
    try {
      setLoading(true);
      console.log('🔄 Loading movie with ID:', id);
      
      // CHANGED: Use the new getMovie function that handles both TMDB and Firebase movies
      const movieData = await getMovie(id);
      
      if (!movieData) {
        console.log('❌ Movie not found for ID:', id);
        setMessage('Movie not found');
        setLoading(false);
        return;
      }
      
      console.log('✅ Movie loaded:', movieData.title);
      setMovie(movieData);

      // Get reviews for this movie
      const reviewsData = await getMovieReviews(id);
      console.log('✅ Reviews loaded:', reviewsData.length);
      setReviews(reviewsData);
    } catch (error) {
      console.error('Error loading movie data:', error);
      setMessage('Error loading movie details: ' + error.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadMovieData();
  }, [loadMovieData]);

  const handleAddReview = async (reviewData) => {
    try {
      const newReview = await addReview({
        ...reviewData,
        movieId: id,
        movieTitle: movie.title
      });
      
      setReviews([newReview, ...reviews]);
      setShowReviewForm(false);
      setMessage('✅ Review added successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error adding review:', error);
      setMessage('❌ Error adding review: ' + error.message);
    }
  };

  const handleUpdateReview = async (reviewId, updatedData) => {
    try {
      await updateReview(reviewId, updatedData);
      setEditingReview(null);
      setShowReviewForm(false);
      setMessage('✅ Review updated successfully!');
      setTimeout(() => setMessage(''), 3000);
      loadMovieData();
    } catch (error) {
      console.error('Error updating review:', error);
      setMessage('❌ Error updating review: ' + error.message);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(reviewId);
        setMessage('✅ Review deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
        loadMovieData();
      } catch (error) {
        console.error('Error deleting review:', error);
        setMessage('❌ Error deleting review: ' + error.message);
      }
    }
  };

  const startEditReview = (review) => {
    setEditingReview(review);
    setShowReviewForm(true);
  };

  // CHANGED: Updated renderStars to work with text ratings
  const renderRating = (rating) => {
    const ratingMap = {
      'excellent': { stars: '⭐️⭐️⭐️⭐️⭐️', label: 'Excellent', variant: 'success' },
      'very-good': { stars: '⭐️⭐️⭐️⭐️', label: 'Very Good', variant: 'primary' },
      'good': { stars: '⭐️⭐️⭐️', label: 'Good', variant: 'info' },
      'average': { stars: '⭐️⭐️', label: 'Average', variant: 'warning' },
      'poor': { stars: '⭐️', label: 'Poor', variant: 'danger' }
    };
    
    const ratingInfo = ratingMap[rating] || { stars: '⭐️⭐️⭐️', label: 'Good', variant: 'info' };
    
    return (
      <Badge bg={ratingInfo.variant} className="fs-6">
        {ratingInfo.stars} {ratingInfo.label}
      </Badge>
    );
  };

  // CHANGED: Get image URL for both TMDB and community movies
  const getImageUrl = (path, size = 'w500') => {
    if (!path) return '/placeholder-movie.jpg';
    if (path.startsWith('http')) return path;
    if (path.startsWith('/placeholder')) return path;
    return `https://image.tmdb.org/t/p/${size}${path}`;
  };

  if (loading) {
    return (
      <Container className="dashboard-container text-center my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h3 className="mt-3">Loading Movie Details...</h3>
        <p className="text-muted">Loading movie with ID: {id}</p>
      </Container>
    );
  }

  if (!movie) {
    return (
      <Container className="dashboard-container text-center my-5">
        <h3>🎬 Movie not found</h3>
        <p className="text-muted">The movie you're looking for doesn't exist in our database.</p>
        <Button href="/" variant="primary" className="mt-3">
          ← Back to Dashboard
        </Button>
      </Container>
    );
  }

  // CHANGED: Check if it's a community movie
  const isCommunityMovie = movie.isCommunity;

  return (
    <Container className="dashboard-container my-4">
      {message && (
        <Alert variant="info" className="mb-3">
          {message}
        </Alert>
      )}
      
      <Row>
        <Col lg={8}>
          {/* Movie Header */}
          <div className="d-flex align-items-start mb-4">
            <Image 
              src={getImageUrl(movie.poster_path)} // CHANGED: Use helper function
              rounded 
              style={{ width: '200px', height: '300px', objectFit: 'cover' }}
              className="me-4"
              alt={movie.title}
              onError={(e) => {
                e.target.src = '/placeholder-movie.jpg';
              }}
            />
            <div className="flex-grow-1">
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h1 className="mb-1">{movie.title}</h1>
                  <div className="mb-2">
                    {isCommunityMovie ? (
                      // CHANGED: Show community movie badge and average review rating
                      <div>
                        <Badge bg="success" className="me-2">Community Movie</Badge>
                        {reviews.length > 0 && (
                          <span className="text-muted">
                            📊 {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    ) : (
                      // TMDB movie rating
                      <div>
                        <span className="text-warning fs-4">
                          {'⭐'.repeat(Math.round(movie.vote_average / 2))}
                          {'☆'.repeat(5 - Math.round(movie.vote_average / 2))}
                        </span>
                        <span className="ms-2 text-muted">
                          {movie.vote_average?.toFixed(1)}/10 ({movie.vote_count || 0} votes)
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <Badge bg={isCommunityMovie ? "success" : "primary"} className="fs-6">
                  {movie.release_date ? new Date(movie.release_date).getFullYear() : movie.releaseYear || 'N/A'}
                </Badge>
              </div>
              
              <div className="mb-3">
                <Badge bg="outline-primary" className="me-2 fs-6 text-primary border border-primary">
                  {movie.genres?.[0]?.name || movie.genre || 'Movie'}
                </Badge>
                <span className="text-muted">
                  ⏱️ {movie.runtime || 'N/A'} min
                </span>
                {isCommunityMovie && (
                  <Badge bg="outline-success" className="ms-2 text-success border border-success">
                    🏆 Community Added
                  </Badge>
                )}
              </div>
              
              <p className="lead">{movie.overview || movie.description}</p>

              <div className="mt-3">
                <strong>🎬 Director:</strong> {movie.director || 'Various'}<br/>
                <strong>👥 Cast:</strong> {movie.cast || 'Not available'}
              </div>
            </div>
          </div>

          {/* Movie Images Section - CHANGED: Only show if we have images */}
          {(movie.poster_path && movie.poster_path !== '/placeholder-movie.jpg') && (
            <Row className="mb-4">
              <Col>
                <div className="images-section bg-light rounded p-4">
                  <h4 className="mb-3">🎬 Movie Gallery</h4>
                  <Row>
                    <Col md={6} className="mb-3">
                      <div className="text-center">
                        <Image 
                          src={getImageUrl(movie.poster_path)}
                          fluid 
                          rounded
                          className="mb-2"
                          alt={`${movie.title} poster`}
                          style={{ maxHeight: '300px', objectFit: 'cover' }}
                        />
                        <p className="text-muted small">Movie Poster</p>
                      </div>
                    </Col>
                    {movie.backdrop_path && movie.backdrop_path !== '/placeholder-movie.jpg' && (
                      <Col md={6} className="mb-3">
                        <div className="text-center">
                          <Image 
                            src={getImageUrl(movie.backdrop_path, 'w1280')}
                            fluid 
                            rounded
                            className="mb-2"
                            alt={`${movie.title} backdrop`}
                            style={{ maxHeight: '300px', objectFit: 'cover' }}
                          />
                          <p className="text-muted small">Movie Backdrop</p>
                        </div>
                      </Col>
                    )}
                  </Row>
                  <p className="text-muted mt-3 mb-0 text-center">
                    Get inspired by the visuals, then share your review below!
                  </p>
                </div>
              </Col>
            </Row>
          )}

          {/* Reviews Section */}
          <Row>
            <Col>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4>🎭 Movie Reviews ({reviews.length})</h4>
                <Button 
                  onClick={() => {
                    setEditingReview(null);
                    setShowReviewForm(!showReviewForm);
                  }}
                  className="btn-primary-custom"
                >
                  {showReviewForm ? '❌ Cancel' : '📝 Write Review'}
                </Button>
              </div>

              {showReviewForm && (
                <div className="mb-4">
                  <ReviewForm 
                    movieId={id}
                    onSubmit={editingReview ? handleUpdateReview : handleAddReview}
                    editingReview={editingReview}
                    onCancel={() => {
                      setEditingReview(null);
                      setShowReviewForm(false);
                    }}
                  />
                </div>
              )}

              <ReviewList 
                reviews={reviews}
                onEditReview={startEditReview}
                onDeleteReview={handleDeleteReview}
              />
            </Col>
          </Row>
        </Col>

        {/* Sidebar */}
        <Col lg={4}>
          <div className="bg-light p-4 rounded">
            <h5>📋 Movie Info</h5>
            <div className="mb-3">
              <strong>🎬 Title:</strong>
              <p className="mb-1">{movie.title}</p>
            </div>
            <div className="mb-3">
              <strong>📅 Release Date:</strong>
              <p className="mb-1">
                {movie.release_date ? new Date(movie.release_date).toLocaleDateString() : 
                 movie.releaseYear ? `${movie.releaseYear}` : 'N/A'}
              </p>
            </div>
            <div className="mb-3">
              <strong>🎭 Genre:</strong>
              <p className="mb-1">
                {movie.genres?.map(g => g.name).join(', ') || movie.genre || 'N/A'}
              </p>
            </div>
            <div className="mb-3">
              <strong>⭐ Rating:</strong>
              <p className="mb-1">
                {isCommunityMovie ? 
                  `Community Movie (${reviews.length} reviews)` : 
                  `${movie.vote_average?.toFixed(1)}/10 (${movie.vote_count || 0} votes)`
                }
              </p>
            </div>
            {!isCommunityMovie && (
              <>
                <div className="mb-3">
                  <strong>💰 Budget:</strong>
                  <p className="mb-1">{movie.budget ? `$${(movie.budget / 1000000).toFixed(1)}M` : 'N/A'}</p>
                </div>
                <div className="mb-3">
                  <strong>🏆 Revenue:</strong>
                  <p className="mb-1">{movie.revenue ? `$${(movie.revenue / 1000000).toFixed(1)}M` : 'N/A'}</p>
                </div>
              </>
            )}
            {isCommunityMovie && (
              <div className="mb-3">
                <strong>🏆 Type:</strong>
                <p className="mb-1">
                  <Badge bg="success">Community Added</Badge>
                </p>
              </div>
            )}
          </div>

          {/* Call to Action Card */}
          <div className="bg-primary text-white p-4 rounded mt-4 text-center">
            <h5>🎉 Enjoyed this movie?</h5>
            <p className="mb-3">Share your thoughts with other movie lovers!</p>
            <Button 
              variant="warning" 
              onClick={() => {
                setEditingReview(null);
                setShowReviewForm(true);
              }}
              className="fw-bold"
            >
              📝 Write a Review
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default MovieDetail;