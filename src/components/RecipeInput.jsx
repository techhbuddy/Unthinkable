import React, { useState } from 'react';

function RecipeInput({ onGenerate, isLoading }) {
  const [ingredients, setIngredients] = useState('');
  const [diet, setDiet] = useState('none');
  const [servings, setServings] = useState(2); // New state for servings
  const [difficulty, setDifficulty] = useState('any'); // New state for difficulty
  const [cookingTime, setCookingTime] = useState('any'); // New state for cooking time

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(ingredients, diet, servings, difficulty, cookingTime);
  };

  return (
    <div className="input-container">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="ingredients">Available Ingredients</label>
          <input
            type="text"
            id="ingredients"
            value={ingredients}
 onChange={(e) => setIngredients(e.target.value)}
            placeholder="e.g., chicken, rice, broccoli"
            required
          />
        </div>
        
        <div className="filters-grid">
          <div className="form-group">
            <label htmlFor="diet">Dietary Preference</label>
            <select id="diet" value={diet} onChange={(e) => setDiet(e.target.value)}>
              <option value="none">None</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="gluten-free">Gluten-Free</option>
              <option value="keto">Keto</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="servings">Serving Size</label>
            <input 
              type="number" 
              id="servings" 
              value={servings}
              min="1"
              onChange={(e) => setServings(e.target.value)} 
            />
          </div>
<div className="form-group">
            <label htmlFor="difficulty">Difficulty</label>
            <select id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option value="any">Any</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="cookingTime">Max Cooking Time</label>
            <select id="cookingTime" value={cookingTime} onChange={(e) => setCookingTime(e.target.value)}>
              <option value="any">Any</option>
              <option value="30 minutes">Under 30 mins</option>
              <option value="1 hour">Under 1 hour</option>
              <option value="2 hours">Under 2 hours</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Generating...' : 'Generate Recipe'}
        </button>
      </form>
    </div>
  );
}

export default RecipeInput;