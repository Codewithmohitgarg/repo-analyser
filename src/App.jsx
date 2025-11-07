import { useState } from 'react';
// 1. Apne custom hook ko import karein
import { useFavorites } from './contexts/FavoritesContext.jsx';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 2. Context se data aur functions nikaalein
  const { favorites, addFavorite, removeFavorite } = useFavorites();

  const handleSubmit = async (e) => {
    // ... (Aapka fetch logic yahi rahega)
    e.preventDefault();
    if (!username) {
      setError('Please enter a username.');
      return;
    }
    setLoading(true);
    setUserData(null);
    setError(null);
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error('User not found!');
      }
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>RepoProbe 🛰️</h1> {/* Naya Naam */}
      
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter GitHub username to probe..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Probing...' : 'Analyze'}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <div className="results-section">
        {loading && <p className="loading-message">Fetching data...</p>}
        
        {userData && (
          <div className="user-card">
            <img src={userData.avatar_url} alt={`${userData.login} avatar`} />
            <h2>{userData.login}</h2>
            <p>{userData.bio || 'No bio provided'}</p>
            
            <ul>
              <li><strong>{userData.followers}</strong>Followers</li>
              <li><strong>{userData.following}</strong>Following</li>
              <li><strong>{userData.public_repos}</strong>Public Repos</li>
            </ul>
            
            <div className="card-actions">
              <a href={userData.html_url} target="_blank" rel="noopener noreferrer">
                View GitHub Profile
              </a>
              {/* 3. Add to Favorite button */}
              <button 
                onClick={() => addFavorite(userData)} 
                className="fav-button"
              >
                Add to Watchlist ⭐
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. Favorites List Dikhana */}
      {favorites.length > 0 && (
        <div className="favorites-section">
          <h2>Repo Watchlist 🔍</h2>
          <div className="favorites-grid">
            {favorites.map((user) => (
              <div key={user.id} className="favorite-card">
                <img src={user.avatar_url} alt={`${user.login} avatar`} />
                <p>{user.login}</p>
                <button 
                  onClick={() => removeFavorite(user.login)} 
                  className="remove-button"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;