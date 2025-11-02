import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const isTMDBMovie = movie.poster_path;

  const getImageUrl = () => {
    if (isTMDBMovie) {
      return `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
    }
    return movie.image || '/placeholder-movie.jpg';
  };

  const getTitle = () => {
    return movie.title;
  };

  const getDescription = () => {
    if (isTMDBMovie) {
      return movie.overview ? movie.overview.substring(0, 120) + '...' : 'No description available.';
    }
    return movie.description ? movie.description.substring(0, 120) + '...' : 'Community added movie.';
  };

  const getYear = () => {
    if (isTMDBMovie) {
      return movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
    }
    return movie.releaseYear || 'N/A';
  };

  const getRating = () => {
    if (isTMDBMovie) {
      return Math.round(movie.vote_average / 2);
    }
    return movie.averageRating || 0;
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#ffc107' : '#6c757d' }}>
        ★
      </span>
    ));
  };

  return (
    <div style={{
      background: 'white',
      border: 'none',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Image Section */}
      <div style={{ position: 'relative' }}>
        <img 
          src={getImageUrl()} 
          alt={getTitle()}
          style={{
            width: '100%',
            height: '300px',
            objectFit: 'cover',
            display: 'block'
          }}
          onError={(e) => {
            e.target.src = '/placeholder-movie.jpg';
          }}
        />
        <span style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: isTMDBMovie ? '#007bff' : '#28a745',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: 'bold'
        }}>
          {isTMDBMovie ? 'TMDB' : 'Community'}
        </span>
      </div>
      
      {/* Content Section */}
      <div style={{ 
        padding: '1.25rem', 
        flex: '1', 
        display: 'flex', 
        flexDirection: 'column' 
      }}>
        <h5 style={{ 
          color: '#2d3436', 
          fontWeight: 'bold', 
          fontSize: '1.1rem', 
          marginBottom: '0.5rem',
          lineHeight: '1.2'
        }}>
          {getTitle()}
        </h5>
        
        <div style={{ marginBottom: '0.5rem' }}>
          <div>
            {renderStars(getRating())}
            <small style={{ color: '#6c757d', marginLeft: '0.5rem' }}>
              {isTMDBMovie ? `(${movie.vote_count || 0})` : '(New)'}
            </small>
          </div>
        </div>
        
        <p style={{ 
          color: '#6c757d', 
          flex: '1',
          fontSize: '0.875rem',
          lineHeight: '1.4',
          marginBottom: '1rem'
        }}>
          {getDescription()}
        </p>
        
        <div style={{ marginTop: 'auto' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '1rem' 
          }}>
            <span style={{
              background: 'transparent',
              color: '#667eea',
              border: '1px solid #667eea',
              padding: '0.35em 0.65em',
              borderRadius: '0.375rem',
              fontSize: '0.75rem'
            }}>
              {getYear()}
            </span>
            {movie.genre && (
              <span style={{
                background: 'transparent',
                color: '#6c757d',
                border: '1px solid #6c757d',
                padding: '0.35em 0.65em',
                borderRadius: '0.375rem',
                fontSize: '0.75rem'
              }}>
                {movie.genre}
              </span>
            )}
          </div>
          
          <Link 
            to={`/movie/${movie.id}`}
            style={{
              display: 'block',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              padding: '12px 24px',
              fontWeight: '600',
              width: '100%',
              textAlign: 'center',
              textDecoration: 'none',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #764ba2, #667eea)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            }}
          >
            {isTMDBMovie ? '🎬 Watch & Review' : '📝 Review Movie'}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;