import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import pages
import Dashboard from './pages/Dashboard';
import MovieDetail from './pages/MovieDetail';
import AddMovie from './pages/AddMovie';
import MyReviews from './pages/MyReviews';
import Profile from './pages/Profile';
import Header from './components/Header';
import { addReview, getMovieReviews } from './services/firebaseService';

function App() {
  useEffect(() => {
    // Test backend connection on app start
    const testBackend = async () => {
      try {
        console.log('🧪 Testing Firebase Backend Connection...');
        
        // Test writing to database
        const review = await addReview({
          movieId: 'test-backend-1',
          movieTitle: 'Backend Test Movie',
          rating: 5,
          comment: 'Testing if backend is working properly'
        });
        console.log('✅ BACKEND WORKING - Review saved to database:', review);
        
        // Test reading from database  
        const reviews = await getMovieReviews('test-backend-1');
        console.log('✅ BACKEND WORKING - Reviews read from database:', reviews);
        
        console.log('🎉 BACKEND CONNECTION SUCCESSFUL! Your app is connected to Firebase.');
        
      } catch (error) {
        console.log('❌ BACKEND CONNECTION FAILED:', error);
        console.log('💡 Make sure you have:');
        console.log('1. Created Firebase project at https://console.firebase.google.com/');
        console.log('2. Enabled Firestore Database');
        console.log('3. Replaced the config in src/config/firebase.js with your actual Firebase config');
      }
    };
    
    testBackend();
  }, []);

  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/add-movie" element={<AddMovie />} />
          <Route path="/my-reviews" element={<MyReviews />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;