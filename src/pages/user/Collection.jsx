import axios from "axios";
import React, { useEffect, useState } from "react";

function Collection() {
  const productApi = import.meta.env.VITE_BASE_URL;
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get(productApi)
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, [productApi]);

  return (
    <div className="p-5">
      <h1 className="my-3 mb-2 text-center">Exclusive Collections</h1>
      <p className="text-center text-muted">
        Fashion-forward designs, made just for you.
      </p>

      <div className="row row-cols-1 row-cols-md-4 g-4">
        {products.map((item, index) => (
          <div className="col" key={item.id || index}>
            <div className="card h-100 shadow-lg" style={{ width: "18rem" }}>
              <img src={item.img} className="card-img-top" alt={item.name} />
              <div className="card-body">
                <h6>{item.name}</h6>
                <p>₹{item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Collection;
