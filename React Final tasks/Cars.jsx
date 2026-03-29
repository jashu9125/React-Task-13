import React, { useState, useEffect } from "react";

export default function Cars() {

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const carImages = [
    "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800",
    "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
    "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800",
    "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800",
    "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800",
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800",
    "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800",
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800",
    "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800"
  ];

  useEffect(() => {

    fetch("https://myfakeapi.com/api/cars/")
      .then((response) => response.json())
      .then((data) => {
        setCars(data.cars);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching cars:", error);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <h2>Loading cars...</h2>;
  }

  return (
    <div className="container">
      <h1>Car Showroom</h1>

      <div className="car-list">
        {cars.slice(0,20).map((car, index) => (
          <div key={car.id} className="car-box">

            <img
              src={carImages[index % carImages.length]}
              alt="car"
              width="250"
            />

            <h2>{car.car} {car.car_model}</h2>

            <p>Price: ${car.price}</p>

          </div>
        ))}
      </div>

    </div>
  );
}