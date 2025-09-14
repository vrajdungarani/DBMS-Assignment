import React, { useState, useEffect } from 'react';
import './RecipeGrid.css';

const RecipeGrid = () => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      const response = await fetch('https://dummyjson.com/recipes?limit=110&skip=0');
      const data = await response.json();
      setRecipes(data.recipes);
    };

    fetchRecipes();
  }, []);

  // Function to render stars for rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }
    
    return stars;
  };

  return (
    <div className="recipe-grid-container">
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <div className="recipe-image-container">
              <img 
                src={recipe.image} 
                alt={recipe.name}
                className="recipe-image"
              />
            </div>
            <div className="recipe-content">
              <h3 className="recipe-title">{recipe.name}</h3>
              <div className="recipe-meta">
                <span className="cuisine">{recipe.cuisine}</span>
                <div className="time-info">
                  <span className="prep-time">Prep: {recipe.prepTimeMinutes}min</span>
                  <span className="cook-time">Cook: {recipe.cookTimeMinutes}min</span>
                </div>
                <span className="servings">{recipe.servings} servings</span>
              </div>
              <div className="rating-section">
                <div className="stars">
                  {renderStars(recipe.rating)}
                </div>
                <span className="review-count">({recipe.reviewCount})</span>
              </div>
              <div className="tags">
                {recipe.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecipeGrid;
