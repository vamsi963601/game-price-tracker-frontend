import { Link } from 'react-router-dom';

const GameCard = ({ game }) => {
    return (
        <div className="group relative bg-surface rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:-translate-y-1">
            {/* Image Container with Overlay */}
            <div className="relative h-64 overflow-hidden">
                {game.imageUrl ? (
                    <img
                        src={game.imageUrl}
                        alt={game.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-surfaceHighlight flex items-center justify-center text-textMuted">
                        No Image
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-xs font-bold text-primary tracking-wider uppercase mb-1">{game.platform}</p>
                <h3 className="text-xl font-display font-bold text-white mb-2 leading-tight truncate" title={game.title}>
                    {game.title}
                </h3>

                <div className="flex justify-between items-end mt-2">
                    <div className="flex flex-col">
                        <span className="text-xs text-textMuted">Current Price</span>
                        <span className="text-2xl font-bold text-white">
                            ${game.currentPrice ? game.currentPrice.toFixed(2) : 'N/A'}
                        </span>
                    </div>

                    <Link
                        to={`/game/${game.id}`}
                        className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-xs font-bold py-2 px-4 rounded-full border border-white/10"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default GameCard;
