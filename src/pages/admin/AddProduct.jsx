import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";



function AddProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const productApi = import.meta.env.VITE_BASE_URL;

  const [data, setData] = useState({
    name: "",
    img: "",
    price: "",
    category: "",
    des: "",
    // fabric:"",
    // color:"",
    rating: "",

  });

  useEffect(() => {
    if (id) {
      axios
        .get(`${productApi}/${id}`)
        .then((res)=>{
          setData(res.data)
        })
        .catch(err => console.log(err));
    }
  }, [id, productApi]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setData({ ...data, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // const request = id
    //   ? axios.put(`${productApi}/${id}`, data)
    //   : axios.post(productApi + "/", data);

    // request
    //   .then(() => {
    //     toast.success("product added successfully")
    //     navigate("/allproduct")
    //   })
    //   .catch((err) => {
    //     toast.danger("Server Error.....")
    //     console.log(err)
    //   });

    if (id) {
      axios.put(`${productApi}/${id}`, data)
        .then((res) => {
          console.log(res.data)
          toast.success("updated successfully")
          // navigate("/allproduct")
        }).catch((err) => {
          toast.danger("Server Error.....")
          console.log(err)
        })
    } else {
      axios.post(productApi + "/", data)
        .then((res) => {
          console.log(res.data)
          toast.success("product added successfully")
          // navigate("/allproduct")
        }).catch((err) => {
          toast.danger("Server Error.....")
          console.log(err)
        })
    }

  };

  return (
    <div className="mx-md-2 me-md-4">
      <form className="p-3 shadow-lg bg-white" onSubmit={handleSubmit}>
        <h4 className="mb-3 text-center">
          {id ? "Update Product" : "Add Product"}
        </h4>

        <div className="row g-3 mx-1">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input
              id="name"
              value={data.name}
              onChange={handleChange}
              className="form-control border-dark form-control-sm"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Image URL</label>
            <input
              id="img"
              value={data.img}
              onChange={handleChange}
              className="form-control border-dark form-control-sm"
              required
            />
          </div>
        </div>

        <div className="row g-3 mx-1 mt-2">
          <div className="col-md-6">
            <label className="form-label">Price (₹)</label>
            <input
              type="number"
              id="price"
              value={data.price}
              onChange={handleChange}
              className="form-control border-dark form-control-sm"
              min="0"
              required
            />

          </div>
          <div className="row g-3 mx-1 mt-2">

            <div className="col-md-6"></div>
            <label className="form-lable">Rating</label>
            <input
              type="number"
              id="rating"
              value={data.rating}
              onChange={handleChange}
              className="form-control border-dark form-control-sm"
              min="0"
              style={{ width: "700px" }}
              required

            />


          </div>
          <div className="col-md-6">
            <label className="form-label">Category</label>
            <select
              id="category"
              value={data.category}
              onChange={handleChange}
              className="form-control border-dark form-control-sm"
              required
            >
              <option value="">Select Category</option>
              <option>Casual Wear</option>
              <option>Traditional Wear</option>
              <option>Western Wear</option>
              <option>Formal Wear</option>
              <option>Ethnic Wear</option>
              <option>Bridal Wear</option>
            </select>
          </div>
        </div>

        <div className="mx-2 mt-3">
          <label className="form-label">Description</label>
          <textarea
            id="des"
            value={data.des}
            onChange={handleChange}
            className="form-control border-dark form-control-sm"
            rows="3"
            required
          />
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-success px-4">
            {id ? "Update" : "Add"} Product
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;
