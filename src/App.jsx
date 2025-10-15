import React, { useState } from 'react';
import Groq from 'groq-sdk';
import RecipeInput from './components/RecipeInput';
import RecipeDisplay from './components/RecipeDisplay';
import './App.css';

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

function App() {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const generateRecipe = async (ingredients, diet, servings, difficulty, cookingTime) => {
    if (!ingredients) {
      setError('Please enter at least one ingredient.');
      return;
    }

    setIsLoading(true);
    setError('');
    setRecipes([]);

    try {
      const prompt = `
        You are an expert culinary AI that generates recipes based on user preferences.
        Generate 3 distinct recipe suggestions based on the following criteria.

        User's Available Ingredients: ${ingredients}
        User's Dietary Preference: ${diet}
        Number of Servings: ${servings}
        Desired Difficulty: ${difficulty}
        Maximum Cooking Time: ${cookingTime}

        For each recipe, provide the following details:
        - title: A creative name for the dish.
        - description: A short, enticing summary.
        - servings: The number of servings this recipe is for (must match the user's request).
        - difficulty: The difficulty level ('Easy', 'Medium', or 'Hard').
        - cookingTime: The estimated total cooking time (must respect the user's maximum).
        // --- THIS IS THE RECOMMENDED CHANGE ---
        - ingredients: An array of objects, where each object has a "name" (string) and "quantity" (string), adjusted for the specified servings.
        - instructions: A step-by-step cooking guide.
        - nutrition: An estimated breakdown including 'calories' and 'protein'.

        Return your response as a single, valid JSON object with a key "recipes" containing an array of the 3 recipe objects.
        Do not include any text outside of the JSON object.
      `;

      const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama-3.1-8b-instant',
        response_format: { type: 'json_object' },
      });

      const responseContent = chatCompletion.choices[0]?.message?.content;
      if (responseContent) {
        const parsedResponse = JSON.parse(responseContent);
        setRecipes(parsedResponse.recipes || []);
      } else {
        setError('The AI returned an empty response. Please try again.');
      }
      
    } catch (err) {
      setError('Failed to generate recipes. Please check your API key or the console for more details.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🍳 Smart Recipe Generator</h1>
        <p>Enter your ingredients and let AI do the magic!</p>
      </header>
      <main>
        <RecipeInput onGenerate={generateRecipe} isLoading={isLoading} />
        {error && <p className="error-message">{error}</p>}
        {isLoading && <div className="loader"></div>}
        {recipes.length > 0 && <RecipeDisplay recipes={recipes} />}
      </main>
      <footer>
      </footer>
    </div>
  );
}

export default App