import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const productApi = import.meta.env.VITE_BASE_URL;
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get(productApi + "/")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // New Arrivals (pick by name or latest 4)  
  const newArrivals = [
    products.find(p => p.name === "Rajasthani art "),
    products.find(p => p.name === "Vivha"),
    products.find(p => p.name === "Wedding Lehenga "),
    products.find(p => p.name === "red bride lehenga"),
   

  ].filter(Boolean);

  console.log("New Arrivals ", newArrivals)

  // Tranding collection 

 const Tranding  = [

 products.find(p => p.name === "saree"),
    products.find(p => p.name === "Paithani"),
    products.find(p => p.name === "south look"),
    products.find(p => p.name === "kira fashion"),

  ].filter(Boolean);

  return (
    <div>
      <div style={{ backgroundColor: "#050405", padding: "20px 0" }}></div>

      {/* Carousel */}
      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="/new18.jpg" className="d-block w-100" alt="Slide 1" />
          </div>

          <div className="carousel-item">
            <img src="/new19.jpg" className="d-block w-100" alt="Slide 2" />
          </div>

          <div className="carousel-item">
            <img src="/new20.jpg" className="d-block w-100" alt="Slide 3" />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </button>
      </div>

      {/* Categories */}
      <section className="categories container">
        <h2 className="mt-5">Shop By Category</h2>

        <div className="row row-cols-1 row-cols-md-6 g-4 my-4">
          {[
            { img: "/assets/image/formal12.jpg", title: "Formal Wear" },
            { img: "/assets/image/party.jpg", title: "Party Wear" },
            { img: "/assets/image/Traditional.jpg", title: "Traditional Wear" },
            { img: "/assets/image/ethenic.jpg", title: "Ethnic Wear" },
            { img: "/assets/image/casual.jpg", title: "Casual Wear" },
            { img: "/assets/image/bridal.jpg", title: "Bridal Wear" },
          ].map((cat, i) => (
            <div className="col" key={i}>
              <div className="card border-0 text-center">
                <img
                  src={cat.img}
                  className="card-img-top rounded-circle"
                  alt={cat.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{cat.title}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <h1 style={{ textAlign: "center", padding: "6px" , marginTop: "30px" }}>New Arrivals</h1>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 container mx-auto mt-2">
        {newArrivals.map((item, index) => (
          <div className="col" key={item.id || index}>
            <div className="card h-100 shadow-lg">
              <img
                src={item.img}
                className="card-img-top pb-2"
                alt={item.name}
              />
              <div className="card-body border-top border-secondary">
                <h6 className="card-title">{item.name}</h6>
                <p className="card-text">₹{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

 {/* Tranding  */}
      <h1 style={{ textAlign: "center", padding: "8px" , marginTop: "30px" }}>Tranding</h1>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4 container mx-auto mt-2 ">
        {Tranding.map((item, index) => (
          <div className="col" key={item.id || index}>
            <div className="card h-100 shadow-lg">
              <img
                src={item.img}
                className="card-img-top pb-2"
                alt={item.name}
              />
              <div className="card-body border-top border-secondary">
                <h6 className="card-title">{item.name}</h6>
                <p className="card-text">₹{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
       </div>
  );
}

export default Home;
