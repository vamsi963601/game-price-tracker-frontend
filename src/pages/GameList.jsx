import { useState, useEffect } from 'react';
import { getAllGames } from '../services/api';
import GameCard from '../components/GameCard';

const GameList = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const data = await getAllGames();
                setGames(data);
            } catch (error) {
                console.error("Failed to load games", error);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, []);

    const filteredGames = games.filter(game =>
        game.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
    );

    return (
        <div>
            {/* Search Section */}
            <div className="mb-16 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-8 tracking-tight">
                    Track Your Favorite <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Games</span>
                </h1>
                <div className="relative group w-full max-w-xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                    <input
                        type="text"
                        placeholder="Search for a game..."
                        className="relative w-full p-4 pl-12 rounded-xl bg-surface border border-white/10 text-white placeholder-textMuted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all shadow-xl text-lg"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-textMuted">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                </div>
            </div>

            {/* Grid */}
            {filteredGames.length === 0 ? (
                <div className="text-center text-textMuted py-20 bg-surface/30 rounded-3xl border border-white/5 backdrop-blur-sm max-w-2xl mx-auto">
                    <p className="text-xl">No games found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
                    {filteredGames.map(game => (
                        <div key={game.id} className="w-full max-w-sm">
                            <GameCard game={game} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default GameList;
