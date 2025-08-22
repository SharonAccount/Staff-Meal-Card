import React from "react";
 function MealCard({ data, onDelete }) {
  return (
    <div
      style={{
        border: "2px solid #333",
        borderRadius: "10px",
        padding: "15px",
        width: "250px",
        marginTop: "20px",
      }}
    >
      <h3>Meal Card</h3>
      <p><strong>ID:</strong> {data.id}</p>
      <p><strong>Name:</strong> {data.firstName} {data.secondName}</p>
      <p><strong>Meal Type:</strong> {data.mealType}</p>
      <button
        onClick={onDelete}
        style={{ marginTop: "10px", backgroundColor: "red", color: "white" }}
      >
        Delete
      </button>
    </div>
  );
}

export default MealCard;