import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col, FloatingLabel } from 'react-bootstrap';

const ReviewForm = ({ movieId, onSubmit, editingReview }) => {
  const [review, setReview] = useState({
    rating: 5,
    comment: ''
  });

  useEffect(() => {
    if (editingReview) {
      setReview({
        rating: editingReview.rating,
        comment: editingReview.comment
      });
    }
  }, [editingReview]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const reviewData = {
      ...review,
      movieId,
      rating: parseInt(review.rating)
    };

    if (editingReview) {
      onSubmit(editingReview.id, reviewData);
    } else {
      onSubmit(reviewData);
    }
    
    if (!editingReview) {
      setReview({
        rating: 5,
        comment: ''
      });
    }
  };

  return (
    <div className="review-form-container p-4 bg-light rounded">
      <h5 className="mb-3">{editingReview ? 'Edit Your Review' : 'Write a Review'}</h5>
      <Form onSubmit={handleSubmit}>
        <Row className="g-3">
          <Col md={12}>
            <Form.Label>Rating: {review.rating} ★</Form.Label>
            <Form.Range
              min="1"
              max="5"
              value={review.rating}
              onChange={(e) => setReview({...review, rating: parseInt(e.target.value)})}
            />
            <div className="text-warning fs-5">
              {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </div>
          </Col>
          <Col xs={12}>
            <FloatingLabel label="Your Review">
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="What did you think of this movie? Share your thoughts..."
                value={review.comment}
                onChange={(e) => setReview({...review, comment: e.target.value})}
                required
              />
            </FloatingLabel>
          </Col>
          <Col xs={12}>
            <Button type="submit" className="btn-primary-custom me-2">
              {editingReview ? 'Update Review' : 'Submit Review'}
            </Button>
            {editingReview && (
              <Button 
                variant="secondary" 
                onClick={() => window.location.reload()}
              >
                Cancel Edit
              </Button>
            )}
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default ReviewForm;