import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Context create karna
const FavoritesContext = createContext();

// 2. Ek custom Hook banana (taaki baar-baar useContext na likhna pade)
export const useFavorites = () => {
  return useContext(FavoritesContext);
};

// 3. Provider component banana
export const FavoritesProvider = ({ children }) => {
  // State banate waqt, pehle Local Storage se data lene ki koshish karein
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('github-favorites');
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  // Jab bhi 'favorites' state change ho, usse Local Storage mein save karein
  useEffect(() => {
    localStorage.setItem('github-favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Favorite add karne ka function
  const addFavorite = (user) => {
    // Check karein ki user pehle se list mein na ho
    if (!favorites.find(fav => fav.login === user.login)) {
      setFavorites(prevFavorites => [...prevFavorites, user]);
      alert(`${user.login} added to favorites!`);
    } else {
      alert(`${user.login} is already in favorites.`);
    }
  };

  // Favorite remove karne ka function
  const removeFavorite = (login) => {
    setFavorites(prevFavorites => prevFavorites.filter(user => user.login !== login));
  };

  // Context ki value (data aur functions)
  const value = {
    favorites,
    addFavorite,
    removeFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};