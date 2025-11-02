import React from 'react';
import { Container, Row, Col, Card, ProgressBar, Badge } from 'react-bootstrap';

const Profile = () => {
  const stats = {
    reviewsCount: 8,
    moviesAdded: 2,
    averageRating: 4.5,
    memberSince: '2024'
  };

  return (
    <Container className="dashboard-container my-4">
      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Body>
              <h3>Welcome to Dossy Movie Reviews! 🎬</h3>
              <p className="text-muted">
                Your ultimate destination for discovering, reviewing, and sharing movies. 
                Join our community of movie enthusiasts and share your cinematic experiences.
              </p>
              
              <div className="mt-4">
                <h5>How Dossy Works:</h5>
                <ul>
                  <li>🔍 <strong>Discover</strong> movies from our extensive database</li>
                  <li>⭐ <strong>Rate</strong> and review movies you've watched</li>
                  <li>📝 <strong>Share</strong> your thoughts with the community</li>
                  <li>➕ <strong>Add</strong> missing movies to our collection</li>
                  <li>✏️ <strong>Manage</strong> your reviews anytime</li>
                </ul>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          {/* Community Stats */}
          <Card className="text-center mb-4">
            <Card.Body>
              <h5>Your Profile Stats</h5>
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Reviews Written</span>
                  <strong>{stats.reviewsCount}</strong>
                </div>
                <ProgressBar 
                  now={(stats.reviewsCount / 20) * 100} 
                  className="mt-1"
                />
              </div>
              
              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>Movies Added</span>
                  <strong>{stats.moviesAdded}</strong>
                </div>
                <ProgressBar 
                  variant="success"
                  now={(stats.moviesAdded / 10) * 100} 
                  className="mt-1"
                />
              </div>
              
              <div>
                <div className="d-flex justify-content-between">
                  <span>Average Rating</span>
                  <strong>{stats.averageRating}/5</strong>
                </div>
                <ProgressBar 
                  variant="warning"
                  now={(stats.averageRating / 5) * 100} 
                  className="mt-1"
                />
              </div>
            </Card.Body>
          </Card>

          {/* Popular Genres */}
          <Card>
            <Card.Body>
              <h5>🎭 Popular Genres</h5>
              <div className="mt-3">
                <Badge bg="primary" className="fs-6 me-2 mb-2 p-2">Action</Badge>
                <Badge bg="success" className="fs-6 me-2 mb-2 p-2">Drama</Badge>
                <Badge bg="warning" className="fs-6 me-2 mb-2 p-2">Comedy</Badge>
                <Badge bg="info" className="fs-6 me-2 mb-2 p-2">Sci-Fi</Badge>
                <Badge bg="danger" className="fs-6 me-2 mb-2 p-2">Horror</Badge>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Profile;