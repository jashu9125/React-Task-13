import React from "react";

export default function Contact() {

  const owners = [
    {
      name: "Jaswanth Tangellamudi",
      role: "Showroom Owner",
      brand: "All Brands",
      phone: "+91 6490314235",
      email: "jaswanth@carshowroom.com",
      location: "Vijayawada, Andhra Pradesh"
    },
    {
      name: "Sujith",
      role: "Sales Manager",
      brand: "BMW",
      phone: "+91 6126356780",
      email: "sujith@carshowroom.com",
      location: "Hyderabad, Telangana"
    },
    
  ];

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>

      <div className="contact-list">
        {owners.map((owner, index) => (
          <div key={index} className="contact-card">
            <h2>{owner.name}</h2>
            <p><b>Role:</b> {owner.role}</p>
            <p><b>Brand:</b> {owner.brand}</p>
            <p><b>Phone:</b> {owner.phone}</p>
            <p><b>Email:</b> {owner.email}</p>
            <p><b>Location:</b> {owner.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}