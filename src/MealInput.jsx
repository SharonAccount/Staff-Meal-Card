import React, { useState } from "react";

function MealInput({ onGenerate }) {
  const [formData, setFormData] = useState({
    id: "",
    firstName: "",
    secondName: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClick = () => {
    if (!formData.id || !formData.firstName || !formData.secondName) {
      alert("Please fill in all fields!");
      return;
    }
    onGenerate(formData);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        name="id"
        placeholder="ID"
        value={formData.id}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <input
        type="text"
        name="secondName"
        placeholder="Second Name"
        value={formData.secondName}
        onChange={handleChange}
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleClick}>Generate Meal Card</button>
    </div>
  );
}
export default MealInput