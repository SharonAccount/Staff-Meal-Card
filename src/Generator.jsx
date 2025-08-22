import React, { useState } from "react";
import UserInputForm from "./UserInputForm";
import MealCard from "./MealCard";

 function MealCardGenerator() {
  const [mealCard, setMealCard] = useState(null);

  const handleGenerate = (formData) => {
    const newCard = {
      id: formData.id,
      fullName: `${formData.firstName} ${formData.secondName}`,
      mealType: "Lunch", // can make this dynamic later
      expiry: new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString(), // expires in 1 day
    };
    setMealCard(newCard);
  };

  const handleDelete = () => {
    setMealCard(null);
  };

  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Meal Card Request</h1>
      <UserInputForm onGenerate={handleGenerate} />
      {mealCard && <MealCard card={mealCard} onDelete={handleDelete} />}
    </div>
  );
}
export default MealCardGenerator;