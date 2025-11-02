import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup, Alert } from 'react-bootstrap';
import { searchMovies, getPopularMovies } from '../services/movieApi';
import { getCommunityMovies } from '../services/firebaseService'; // CHANGED: Use getCommunityMovies instead of getMovies
import MovieCard from '../components/MovieCard';

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const [popularMovies, communityMovies] = await Promise.all([
        getPopularMovies(),
        getCommunityMovies() // CHANGED: Use the new function
      ]);
      
      console.log('📺 TMDB Movies:', popularMovies.length);
      console.log('🔥 Community Movies:', communityMovies.length);
      
      const allMovies = [...popularMovies, ...communityMovies];
      setMovies(allMovies);
    } catch (error) {
      console.error('Error loading movies:', error);
      setMessage('Error loading movies');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadMovies();
      return;
    }

    try {
      setLoading(true);
      // Search in both TMDB movies and community movies
      const [tmdbResults, communityMovies] = await Promise.all([
        searchMovies(searchQuery),
        getCommunityMovies()
      ]);
      
      // Also search in community movies
      const communityResults = communityMovies.filter(movie => 
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      const results = [...tmdbResults, ...communityResults];
      setMovies(results);
      setMessage(results.length === 0 ? 'No movies found' : `Found ${results.length} movies`);
    } catch (error) {
      console.error('Error searching movies:', error);
      setMessage('Error searching movies');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="dashboard-container my-4">
      {/* Hero Search Section */}
      <Row className="hero-search-section mb-5">
        <Col>
          <div className="text-center mb-4">
            <h1 className="gradient-text mb-3">Discover Amazing Movies</h1>
            <p className="lead text-light">
              Explore, review, and share your favorite movies with the Dossy community
            </p>
          </div>
          
          <Form onSubmit={handleSearch} className="search-form mx-auto">
            <InputGroup size="lg">
              <Form.Control
                type="text"
                placeholder="Search for movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <Button type="submit" className="search-btn">
                🔍 Search
              </Button>
            </InputGroup>
          </Form>
        </Col>
      </Row>

      {message && (
        <Alert variant="info" className="mb-4">
          {message}
        </Alert>
      )}

      {/* Stats Section - UPDATED with real data */}
      <Row className="stats-section mb-5">
        <Col md={3} className="text-center">
          <div className="stat-item">
            <div className="stat-number">{movies.length}</div>
            <div className="stat-label">Total Movies</div>
          </div>
        </Col>
        <Col md={3} className="text-center">
          <div className="stat-item">
            <div className="stat-number">
              {[...new Set(movies.map(movie => movie.genres?.[0]?.name || movie.genre))].length}
            </div>
            <div className="stat-label">Genres</div>
          </div>
        </Col>
        <Col md={3} className="text-center">
          <div className="stat-item">
            <div className="stat-number">
              {movies.filter(movie => movie.isCommunity).length}
            </div>
            <div className="stat-label">Community Movies</div>
          </div>
        </Col>
        <Col md={3} className="text-center">
          <div className="stat-item">
            <div className="stat-number">
              {movies.filter(movie => !movie.isCommunity).length}
            </div>
            <div className="stat-label">TMDB Movies</div>
          </div>
        </Col>
      </Row>

      {/* Movies Grid */}
      <Row className="movies-grid-section">
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="section-title">🎬 Featured Movies ({movies.length})</h2>
            <div>
              <Button 
                variant="outline-primary" 
                onClick={loadMovies}
                disabled={loading}
                className="me-2"
              >
                {loading ? '🔄 Loading...' : '🔄 Refresh'}
              </Button>
              <Button href="/add-movie" variant="success">
                ➕ Add Movie
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3">Loading movies from TMDB and Community...</p>
            </div>
          ) : movies.length === 0 ? (
            <Card className="text-center empty-state">
              <Card.Body>
                <div className="empty-icon mb-3">🎭</div>
                <h4 className="text-muted mb-3">No Movies Found</h4>
                <p className="text-muted mb-4">
                  Try searching for different movies or add a new one to our collection!
                </p>
                <Button href="/add-movie" variant="primary" size="lg">
                  ➕ Add New Movie
                </Button>
              </Card.Body>
            </Card>
          ) : (
            <>
              {/* Community Movies Section */}
              {movies.filter(movie => movie.isCommunity).length > 0 && (
                <div className="mb-5">
                  <h4 className="text-success mb-3">
                    🏆 Community Movies ({movies.filter(movie => movie.isCommunity).length})
                  </h4>
                  <Row>
                    {movies
                      .filter(movie => movie.isCommunity)
                      .map(movie => (
                        <Col key={movie.id} lg={4} md={6} className="mb-4">
                          <MovieCard movie={movie} />
                        </Col>
                      ))
                    }
                  </Row>
                </div>
              )}

              {/* TMDB Movies Section */}
              {movies.filter(movie => !movie.isCommunity).length > 0 && (
                <div>
                  <h4 className="text-primary mb-3">
                    🎬 Popular Movies ({movies.filter(movie => !movie.isCommunity).length})
                  </h4>
                  <Row>
                    {movies
                      .filter(movie => !movie.isCommunity)
                      .map(movie => (
                        <Col key={movie.id} lg={4} md={6} className="mb-4">
                          <MovieCard movie={movie} />
                        </Col>
                      ))
                    }
                  </Row>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;