const TMDB_API_KEY = 'your_tmdb_api_key_here';
const BASE_URL = 'https://api.themoviedb.org/3';

// Sample movie data for demo (replace with actual TMDB API calls)
const sampleMovies = [
  {
    id: 1,
    title: "Inception",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop_path: "/s2bT29y0ngXxxu2IA8AOzzXTRhd.jpg",
    overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    release_date: "2010-07-16",
    vote_average: 8.4,
    vote_count: 35000,
    runtime: 148,
    genres: [{ name: "Sci-Fi" }, { name: "Action" }],
    budget: 160000000,
    revenue: 836800000
  },
  {
    id: 2,
    title: "The Shawshank Redemption",
    poster_path: "/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    backdrop_path: "/iNh3BivHyg5sQRPP1KOkzguEX0H.jpg",
    overview: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    release_date: "1994-09-23",
    vote_average: 9.3,
    vote_count: 28000,
    runtime: 142,
    genres: [{ name: "Drama" }],
    budget: 25000000,
    revenue: 28340000
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
    overview: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    release_date: "2008-07-18",
    vote_average: 9.0,
    vote_count: 30000,
    runtime: 152,
    genres: [{ name: "Action" }, { name: "Crime" }, { name: "Drama" }],
    budget: 185000000,
    revenue: 1006000000
  },
  {
    id: 4,
    title: "Pulp Fiction",
    poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    backdrop_path: "/4cDFJr4HnXN5AdPw4AKrmLlMWdO.jpg",
    overview: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    release_date: "1994-10-14",
    vote_average: 8.9,
    vote_count: 27000,
    runtime: 154,
    genres: [{ name: "Crime" }, { name: "Drama" }],
    budget: 8000000,
    revenue: 214200000
  },
  {
    id: 5,
    title: "Forrest Gump",
    poster_path: "/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    backdrop_path: "/7c9UVPPiTPltip9smwt1xwzRLgK.jpg",
    overview: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    release_date: "1994-06-23",
    vote_average: 8.8,
    vote_count: 25000,
    runtime: 142,
    genres: [{ name: "Drama" }, { name: "Romance" }],
    budget: 55000000,
    revenue: 678200000
  }
];

export const searchMovies = async (query) => {
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (query) {
      return sampleMovies.filter(movie => 
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
    }
    return sampleMovies;
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
};

export const getMovieDetails = async (movieId) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 300));
    const movie = sampleMovies.find(m => m.id.toString() === movieId.toString());
    return movie || null;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

export const getPopularMovies = async () => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500));
    return sampleMovies;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return [];
  }
};