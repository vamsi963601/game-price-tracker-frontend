import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GameList from './pages/GameList';
import GameDetails from './pages/GameDetails';
import Wishlist from './pages/Wishlist';

function App() {
  return (
    <Router>
      <div className="min-h-screen text-text font-sans">
        {/* Glassmorphism Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/50 backdrop-blur-md border-b border-white/10">
          <div className="container mx-auto px-6 h-20 flex justify-between items-center">
            <Link to="/" className="text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              GameTracker
            </Link>
            <div className="space-x-8">
              <Link to="/" className="text-sm font-medium hover:text-primary transition-colors duration-300">Home</Link>
              <Link to="/wishlist" className="text-sm font-medium hover:text-primary transition-colors duration-300">Wishlist</Link>
            </div>
          </div>
        </nav>

        {/* Main Content with top padding for fixed navbar */}
        <main className="container mx-auto px-6 pt-32 pb-12 max-w-7xl min-h-[calc(100vh-5rem)] flex flex-col items-center">
          <div className="w-full">
            <Routes>
              <Route path="/" element={<GameList />} />
              <Route path="/game/:id" element={<GameDetails />} />
              <Route path="/wishlist" element={<Wishlist />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
