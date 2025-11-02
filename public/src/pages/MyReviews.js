import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getAllReviews, deleteReview } from '../services/firebaseService';

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    const reviewsData = await getAllReviews();
    setReviews(reviewsData);
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await deleteReview(reviewId);
        setMessage('Review deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
        loadReviews();
      } catch (error) {
        console.error('Error deleting review:', error);
        setMessage('Error deleting review');
      }
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'text-warning' : 'text-muted'}>
        ★
      </span>
    ));
  };

  return (
    <Container className="dashboard-container my-4">
      <Row>
        <Col>
          <div className="text-center mb-5">
            <h1>My Reviews</h1>
            <p className="text-muted">Manage all your movie reviews</p>
          </div>

          {message && (
            <Alert variant="info" className="mb-3">
              {message}
            </Alert>
          )}

          {reviews.length === 0 ? (
            <Card className="text-center p-5">
              <Card.Body>
                <h4 className="text-muted mb-3">No Reviews Yet</h4>
                <p className="text-muted mb-4">
                  Start sharing your movie experiences with the community!
                </p>
                <Button as={Link} to="/" className="btn-primary-custom">
                  Explore Movies
                </Button>
              </Card.Body>
            </Card>
          ) : (
            <Row>
              {reviews.map(review => (
                <Col key={review.id} lg={6} className="mb-4">
                  <Card className="h-100">
                    <Card.Body>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="mb-1">
                            <Link 
                              to={`/movie/${review.movieId}`} 
                              className="text-decoration-none"
                            >
                              {review.movieTitle || 'Movie'}
                            </Link>
                          </h5>
                          <div className="rating-stars">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                        <Badge bg="light" text="dark">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </Badge>
                      </div>
                      
                      <Card.Text className="mb-3">{review.comment}</Card.Text>
                      
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">
                          Reviewed on {new Date(review.createdAt).toLocaleDateString()}
                        </small>
                        <div>
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => handleDeleteReview(review.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}

          {/* Stats Card */}
          <Row className="mt-5">
            <Col md={4}>
              <Card className="text-center bg-primary text-white">
                <Card.Body>
                  <h3>{reviews.length}</h3>
                  <p>Total Reviews</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="text-center bg-success text-white">
                <Card.Body>
                  <h3>
                    {reviews.length > 0 
                      ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)
                      : '0.0'
                    }
                  </h3>
                  <p>Average Rating</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="text-center bg-warning text-white">
                <Card.Body>
                  <h3>
                    {[...new Set(reviews.map(review => review.movieId))].length}
                  </h3>
                  <p>Movies Reviewed</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default MyReviews;