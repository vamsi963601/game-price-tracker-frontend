import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getGameById } from '../services/api';

const GameDetails = () => {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGame = async () => {
            try {
                const data = await getGameById(id);
                setGame(data);
            } catch (error) {
                console.error("Failed to load game details", error);
            } finally {
                setLoading(false);
            }
        };

        fetchGame();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
        </div>
    );

    if (!game) return <div className="text-center mt-20 text-2xl text-accent font-bold">Game not found</div>;

    return (
        <div className="relative">
            {/* Background Backdrop */}
            <div className="fixed inset-0 top-0 z-0 h-[60vh] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10"></div>
                {game.imageUrl && (
                    <img src={game.imageUrl} alt="Background" className="w-full h-full object-cover blur-sm opacity-30 scale-105" />
                )}
            </div>

            <div className="relative z-10 max-w-6xl mx-auto">
                <Link to="/" className="inline-flex items-center text-textMuted hover:text-white mb-8 transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                    Back to Games
                </Link>

                <div className="grid md:grid-cols-3 gap-12">
                    {/* Left Column: Image & Quick Stats */}
                    <div className="md:col-span-1 space-y-6">
                        <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative group">
                            {game.imageUrl ? (
                                <img src={game.imageUrl} alt={game.title} className="w-full h-auto object-cover" />
                            ) : (
                                <div className="h-64 bg-surfaceHighlight flex items-center justify-center text-textMuted">No Image</div>
                            )}
                        </div>

                        <div className="bg-surface/50 backdrop-blur-md rounded-2xl p-6 border border-white/5 space-y-4">
                            <div>
                                <span className="text-sm text-textMuted uppercase tracking-wider">Platform</span>
                                <p className="text-lg font-bold text-white mb-1">{game.platform}</p>
                            </div>
                            <div className="border-t border-white/10 pt-4">
                                <span className="text-sm text-textMuted uppercase tracking-wider">Current Price</span>
                                <p className="text-4xl font-display font-bold text-green-400 mt-1">
                                    ${game.currentPrice ? game.currentPrice.toFixed(2) : 'N/A'}
                                </p>
                            </div>

                            {game.storeUrl && (
                                <a href={game.storeUrl} target="_blank" rel="noopener noreferrer"
                                    className="block w-full text-center bg-primary hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-primary/25 mt-6">
                                    Visit Store Page
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Details & History */}
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <h1 className="text-5xl font-display font-bold text-white mb-2 leading-tight">{game.title}</h1>
                            <div className="flex items-center space-x-2 text-textMuted">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <span>Last updated: {new Date().toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="bg-surface/50 backdrop-blur-md rounded-2xl p-8 border border-white/5">
                            <h2 className="text-2xl font-bold mb-6 flex items-center">
                                <svg className="w-6 h-6 mr-3 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>
                                Price History
                            </h2>

                            {game.priceHistory && game.priceHistory.length > 0 ? (
                                <div className="overflow-hidden rounded-xl border border-white/5">
                                    <table className="w-full text-left">
                                        <thead className="bg-white/5 text-textMuted text-xs uppercase tracking-wider">
                                            <tr>
                                                <th className="p-4 font-semibold">Date</th>
                                                <th className="p-4 font-semibold text-right">Price</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {game.priceHistory.map((history) => (
                                                <tr key={history.id} className="hover:bg-white/5 transition-colors">
                                                    <td className="p-4 text-white font-medium">{new Date(history.timestamp).toLocaleDateString()}</td>
                                                    <td className="p-4 text-right font-display text-green-400 font-bold">${history.price.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-12 bg-white/5 rounded-xl border border-white/5 border-dashed">
                                    <p className="text-textMuted">No price history available for this game yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GameDetails;
