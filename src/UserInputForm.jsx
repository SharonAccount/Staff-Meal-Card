import React, { useState } from "react";

 function UserInputForm({ onGenerate }) {
  const [formData, setFormData] = useState({
    id: "",
    firstName: "",
    secondName: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    if (!formData.id || !formData.firstName || !formData.secondName) {
      alert("Please fill in all fields!");
      return;
    }

    onGenerate(formData); // send data to parent
    setFormData({ id: "", firstName: "", secondName: "" }); // reset form
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
      <label className="block mb-2 font-semibold">ID Number</label>
      <input
        type="text"
        name="id"
        value={formData.id}
        onChange={handleChange}
        className="w-full p-2 mb-4 border rounded-lg"
        placeholder="Enter ID"
      />

      <label className="block mb-2 font-semibold">First Name</label>
      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        className="w-full p-2 mb-4 border rounded-lg"
        placeholder="Enter First Name"
      />

      <label className="block mb-2 font-semibold">Second Name</label>
      <input
        type="text"
        name="secondName"
        value={formData.secondName}
        onChange={handleChange}
        className="w-full p-2 mb-4 border rounded-lg"
        placeholder="Enter Second Name"
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
      >
        Generate Meal Card
      </button>
    </div>
  );
}
export default UserInputForm;