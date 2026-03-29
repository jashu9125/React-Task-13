import React from "react";

export default function Services() {
  const services = [
    {
      title: "Car Sales",
      description: "Wide range of cars including Tesla, BMW, Audi, Hyundai and more."
    },
    {
      title: "Test Drive",
      description: "Book a free test drive for any car available in our showroom."
    },
    {
      title: "Car Financing",
      description: "Flexible EMI and finance options from trusted banks."
    },
    {
      title: "Car Insurance",
      description: "Affordable and complete insurance coverage for your vehicle."
    },
    {
      title: "Car Maintenance",
      description: "Professional servicing and regular maintenance support."
    },
    {
      title: "Car Accessories",
      description: "Seat covers, infotainment systems, alloy wheels and more."
    },
    {
      title: "Extended Warranty",
      description: "Extended warranty plans for long-term vehicle protection."
    },
    {
      title: "Vehicle Exchange",
      description: "Exchange your old car for a brand new vehicle easily."
    },
    {
      title: "Roadside Assistance",
      description: "24/7 roadside support for emergencies and breakdowns."
    },
    {
      title: "Car Customization",
      description: "Modify interiors, wheels, lighting and performance upgrades."
    },
    {
      title: "Vehicle Registration",
      description: "Complete assistance with RTO registration and documentation."
    },
    {
      title: "Doorstep Delivery",
      description: "Get your new car delivered safely to your home."
    }
  ];

  return (
    <div className="services-container">
      <h1>Our Services</h1>

      <div className="services-list">
        {services.map((service, index) => (
          <div key={index} className="service-box">
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}