import React from 'react';
import { Card, Image, Badge, Button } from 'react-bootstrap';

const ReviewList = ({ reviews, onEditReview, onDeleteReview }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'text-warning' : 'text-muted'}>
        ★
      </span>
    ));
  };

  return (
    <div className="review-list">
      <h5 className="mb-3">Recent Reviews ({reviews.length})</h5>
      {reviews.length === 0 ? (
        <Card className="text-center p-4">
          <Card.Text className="text-muted">
            No reviews yet. Be the first to review this movie!
          </Card.Text>
        </Card>
      ) : (
        reviews.map((review) => (
          <Card key={review.id} className="review-card mb-3">
            <Card.Body>
              <div className="d-flex align-items-start mb-2">
                <Image 
                  src={review.userAvatar} 
                  roundedCircle 
                  width="40" 
                  height="40"
                  className="me-3"
                  alt={review.userName}
                />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0">{review.userName}</h6>
                    <Badge bg="light" text="dark">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </Badge>
                  </div>
                  <div className="rating-stars mb-1">
                    {renderStars(review.rating)}
                  </div>
                </div>
              </div>
              <Card.Text className="mb-2">{review.comment}</Card.Text>
              <div className="d-flex justify-content-between align-items-center">
                <small className="text-muted">
                  Reviewed on {new Date(review.createdAt).toLocaleDateString()}
                </small>
                <div>
                  <Button 
                    variant="outline-primary" 
                    size="sm" 
                    className="me-2"
                    onClick={() => onEditReview(review)}
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="outline-danger" 
                    size="sm"
                    onClick={() => onDeleteReview(review.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
};

export default ReviewList;