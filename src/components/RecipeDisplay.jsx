import React from 'react';

function RecipeDisplay({ recipes }) {
  return (
    <div className="recipe-results-container">
      <h2>Your Recipes ✨</h2>
      <div className="recipes-grid">
        {recipes.map((recipe, index) => (
          <div key={index} className="recipe-card">
            <h3>{recipe.title}</h3>

            <div className="recipe-meta">
              <span><strong>Servings:</strong> {recipe.servings}</span>
              <span><strong>Difficulty:</strong> {recipe.difficulty}</span>
              <span><strong>Time:</strong> {recipe.cookingTime}</span>
            </div>

            <p className="recipe-description">{recipe.description}</p>
            
            <div className="nutrition-info">
              <span><strong>Calories:</strong> {recipe.nutrition.calories}</span>
              <span><strong>Protein:</strong> {recipe.nutrition.protein}</span>
            </div>
<h4>Ingredients</h4>
            <ul>
              {recipe.ingredients.map((item, i) => (
                <li key={i}>
                  {item.quantity} {item.name}
                </li>
              ))}
            </ul>

            <h4>Instructions</h4>
            <ol>
              {recipe.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeDisplay;