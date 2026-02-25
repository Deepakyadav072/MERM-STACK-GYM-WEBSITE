import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [gender, setGender] = useState("");
  const [bmi, setBmi] = useState("");

  const calculateBMI = async (e) => {
    e.preventDefault();

    if (!height || !weight || !gender) {
      toast.error("Please enter valid height, weight and gender.");
      return;
    }

    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/calculate-bmi",
        { height: parseFloat(height), weight: parseFloat(weight), gender },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      
      setBmi(data.data.bmi);
      toast.success(`BMI: ${data.data.bmi} - ${data.data.category}`);
      
      if (data.data.category === "Underweight" || data.data.category === "Overweight" || data.data.category === "Obese") {
        toast.warning(data.data.recommendation);
      } else {
        toast.info(data.data.recommendation);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to calculate BMI");
    }
  };

  return (
    <section className="bmi">
      <h1>BMI CALCULATOR</h1>
      <div className="container">
        <div className="wrapper">
          <form onSubmit={calculateBMI}>
            <div>
              <label>Height (cm)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <button type="submit">Calculate BMI</button>
          </form>
        </div>
        <div className="wrapper">
          <img src="/bmi.jpg" alt="bmiImage" />
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
