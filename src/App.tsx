
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Favorites from './pages/Favorites';
import MovieDetail from './pages/MovieDetail';
import NotFound from './pages/NotFound';
import VideoPlayer from './components/player/VideoPlayer';
import { movies } from './data/movies';

function MovieWatchRoute() {
  const { id } = useParams();

  const movie = movies.find((item) => item.id === id);

  return <VideoPlayer src={movie?.videoUrl ?? ''} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetail />} />
        <Route path="/movies/:id/watch" element={<MovieWatchRoute />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


