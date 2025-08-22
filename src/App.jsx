import './App.css';
import React, { useState } from "react";
import MealInput from "./MealInput";
import MealCard from "./MealCard";

function App() {
  const [mealData, setMealData] = useState(null);

  // Function to determine meal type based on current time
  const getMealType = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const time = hours * 60 + minutes; // convert to minutes for easy comparison

    // Breakfast: 6:30–7:00 OR 8:30–10:00
    if ((time >= 390 && time <= 420) || (time >= 510 && time <= 600)) {
      return "Breakfast";
    }
    // Lunch: 12:30–3:00
    if (time >= 750 && time <= 900) {
      return "Lunch";
    }
    // Dinner: 5:30–7:00
    if (time >= 1050 && time <= 1140) {
      return "Dinner";
    }

    // If not in a meal slot, decide next meal
    if (time < 390) return "Breakfast";
    if (time < 750) return "Lunch";
    if (time < 1050) return "Dinner";
    return "Breakfast"; // after dinner, next is tomorrow’s breakfast
  };

  // Handle generate button
  const handleGenerate = (formData) => {
    const mealType = getMealType();
    setMealData({ ...formData, mealType });
  };

  // Handle delete
  const handleDelete = () => {
    setMealData(null);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Meal Card Generator</h1>
      <MealInput onGenerate={handleGenerate} />
      {mealData && <MealCard data={mealData} onDelete={handleDelete} />}
    </div>
  );
}


export default App;
