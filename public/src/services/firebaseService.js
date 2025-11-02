import { db } from '../config/firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where,
  orderBy,
  getDoc  // ADD THIS IMPORT
} from 'firebase/firestore';
import { getMovieDetails } from './movieApi'; // ADD THIS IMPORT

// Simple user management
const getUserId = () => {
  let userId = localStorage.getItem('dossy_userId');
  if (!userId) {
    userId = 'user-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('dossy_userId', userId);
  }
  return userId;
};

// Reviews CRUD Operations
export const addReview = async (reviewData) => {
  try {
    const docRef = await addDoc(collection(db, 'reviews'), {
      ...reviewData,
      createdAt: new Date().toISOString(),
      userName: 'Dossy User',
      userAvatar: 'https://ui-avatars.com/api/?name=User&background=random',
      userId: getUserId()
    });
    return { id: docRef.id, ...reviewData };
  } catch (error) {
    console.error('Error adding review:', error);
    throw error;
  }
};

export const getMovieReviews = async (movieId) => {
  try {
    const q = query(
      collection(db, 'reviews'), 
      where('movieId', '==', movieId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const reviews = [];
    querySnapshot.forEach((doc) => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    return reviews;
  } catch (error) {
    console.error('Error getting reviews:', error);
    return [];
  }
};

export const updateReview = async (reviewId, updatedData) => {
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await updateDoc(reviewRef, {
      ...updatedData,
      updatedAt: new Date().toISOString()
    });
    return { id: reviewId, ...updatedData };
  } catch (error) {
    console.error('Error updating review:', error);
    throw error;
  }
};

export const deleteReview = async (reviewId) => {
  try {
    const reviewRef = doc(db, 'reviews', reviewId);
    await deleteDoc(reviewRef);
    return true;
  } catch (error) {
    console.error('Error deleting review:', error);
    throw error;
  }
};

export const getAllReviews = async () => {
  try {
    const currentUserId = getUserId();
    const q = query(
      collection(db, 'reviews'), 
      where('userId', '==', currentUserId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const reviews = [];
    querySnapshot.forEach((doc) => {
      reviews.push({ id: doc.id, ...doc.data() });
    });
    return reviews;
  } catch (error) {
    console.error('Error getting all reviews:', error);
    return [];
  }
};

// Movies CRUD Operations - FIXED VERSION
export const addMovie = async (movieData) => {
  try {
    const movieToAdd = {
      ...movieData,
      userId: getUserId(),
      createdAt: new Date().toISOString(),
      isCommunity: true, // MARK AS COMMUNITY MOVIE
      // Add fields to match TMDB structure
      vote_average: 0,
      vote_count: 0,
      release_date: `${movieData.releaseYear}-01-01`,
      genres: [{ name: movieData.genre }],
      runtime: 120,
      budget: 0,
      revenue: 0,
      director: movieData.director || 'Unknown',
      cast: 'Not available',
      overview: movieData.description,
      // Ensure image field is properly set
      poster_path: movieData.image || '/placeholder-movie.jpg',
      backdrop_path: movieData.image || '/placeholder-movie.jpg'
    };

    const docRef = await addDoc(collection(db, 'movies'), movieToAdd);
    
    console.log('✅ Movie added to Firebase with ID:', docRef.id);
    return { 
      id: docRef.id, // Use Firebase ID
      ...movieToAdd 
    };
  } catch (error) {
    console.error('Error adding movie:', error);
    throw error;
  }
};

export const getMovies = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'movies'));
    const movies = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      movies.push({ 
        id: doc.id, // Use Firebase document ID
        ...data,
        // Ensure proper image URLs
        poster_path: data.image || data.poster_path || '/placeholder-movie.jpg',
        backdrop_path: data.image || data.backdrop_path || '/placeholder-movie.jpg'
      });
    });
    return movies;
  } catch (error) {
    console.error('Error getting movies:', error);
    return [];
  }
};

// ADD THIS FUNCTION - Get community movies only
export const getCommunityMovies = async () => {
  try {
    const q = query(
      collection(db, 'movies'),
      where('isCommunity', '==', true)
    );
    
    const querySnapshot = await getDocs(q);
    const movies = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      movies.push({ 
        id: doc.id, // Use Firebase document ID
        ...data,
        // Ensure proper image URLs
        poster_path: data.image || data.poster_path || '/placeholder-movie.jpg',
        backdrop_path: data.image || data.backdrop_path || '/placeholder-movie.jpg'
      });
    });
    
    console.log('✅ Found community movies:', movies.length);
    return movies;
  } catch (error) {
    console.error('Error getting community movies:', error);
    return [];
  }
};

// ADD THIS FUNCTION - Get movie by ID (handles both TMDB and Firebase movies)
export const getMovie = async (movieId) => {
  try {
    console.log('🔍 Getting movie with ID:', movieId);
    
    // Check if it's a TMDB movie (numeric ID)
    if (!isNaN(movieId)) {
      console.log('📺 Getting TMDB movie');
      return await getMovieDetails(movieId);
    }
    
    // Otherwise, it's a Firebase community movie
    console.log('🔥 Getting Firebase community movie');
    const movieDoc = await getDoc(doc(db, 'movies', movieId));
    
    if (movieDoc.exists()) {
      const data = movieDoc.data();
      console.log('✅ Found community movie:', data.title);
      
      const movie = {
        id: movieDoc.id,
        ...data,
        // Ensure all required fields
        poster_path: data.image || data.poster_path || '/placeholder-movie.jpg',
        backdrop_path: data.image || data.backdrop_path || '/placeholder-movie.jpg',
        overview: data.description || data.overview || 'No description available.',
        vote_average: data.vote_average || 0,
        vote_count: data.vote_count || 0,
        release_date: data.release_date || `${data.releaseYear}-01-01`,
        genres: data.genres || [{ name: data.genre || 'Movie' }],
        runtime: data.runtime || 120,
        budget: data.budget || 0,
        revenue: data.revenue || 0,
        director: data.director || 'Unknown',
        cast: data.cast || 'Not available'
      };
      
      return movie;
    }
    
    console.log('❌ Movie not found in Firebase');
    return null;
  } catch (error) {
    console.error('Error getting movie:', error);
    return null;
  }
};