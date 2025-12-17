import { Link } from 'react-router-dom';

const Wishlist = () => {
    // Placeholder for wishlist logic (local storage or backend)
    // For now, just a static page
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="bg-surface/50 backdrop-blur-md p-12 rounded-3xl border border-white/5 shadow-2xl max-w-2xl w-full">
                <div className="w-20 h-20 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/30">
                    <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                </div>
                <h1 className="text-4xl font-display font-bold text-white mb-4">My Wishlist</h1>
                <p className="text-textMuted text-lg mb-8 max-w-md mx-auto">
                    You haven't added any games to your wishlist yet. Start tracking your favorite games today.
                </p>
                <Link
                    to="/"
                    className="inline-flex items-center bg-white text-black font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
                >
                    Browse Games
                </Link>
            </div>
        </div>
    );
};

export default Wishlist;
