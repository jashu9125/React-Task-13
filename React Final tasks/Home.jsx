import React, { useContext, useEffect, useCallback } from "react";
import { ShowroomContext } from "../ShowroomContext";
import { useNavigate, Outlet } from "react-router-dom";

export default function Home() {

  const { state } = useContext(ShowroomContext);
  const addCar = () => {
  dispatch({
    type: "ADD_CAR",
    payload: { name: "Toyota Supra", price: "$70,000" }
  });
};

  const navigate = useNavigate();

  useEffect(() => {
    console.log("Home component loaded");
  }, []);

  const exploreCars = useCallback(() => {
    navigate("/cars");
  }, [navigate]);

  const features = [
    "Premium Car Collection",
    "Easy Finance Options",
    "Free Test Drive",
    "24/7 Customer Support"
  ];

  

  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <h1>Jas Car</h1>
        <p>Your destination for luxury and performance cars.</p>
        <button className="hero-btn" onClick={exploreCars}>
          Explore Cars
        </button>
      </section>

      {/* Featured Cars */}
      <section className="featured-cars">
        <h2>Featured Cars</h2>
         <button onClick={addCar}>Add New Car</button>
        <div className="car-list">
          {state.cars.map((car, index) => (
            <div key={index} className="car-card">
              <h3>{car.name}</h3>
              <p>{car.price}</p>
            </div>
          ))}
        </div>

      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Our Showroom</h2>

        <div className="feature-list">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              {feature}
            </div>
          ))}
        </div>

      </section>

      <section className="cta">
        <h2>Book Your Test Drive Today</h2>
        <button className="cta-btn">Contact Us</button>
      </section>

      <Outlet />

    </div>
  );
}