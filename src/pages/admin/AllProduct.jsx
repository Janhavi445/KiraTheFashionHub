import React, { useEffect, useState } from "react";
import axios from "axios";
import { data, Link } from "react-router-dom";
import { HiPencilSquare } from "react-icons/hi2";
import { TbTrashXFilled } from "react-icons/tb";


function AllProduct() {
  const [products, setProducts] = useState([]);
  const productApi = import.meta.env.VITE_BASE_URL;


  // CurrentPage -> which page the user is currently on...... 
  const [currentPage, setCurrentPage] = useState(1);

  //itemPerPage -> how many item to show on one page.......
  const [itemPerPage, setItemPerPage] = useState(4);

  const startIndex = (currentPage - 1) * itemPerPage;
  const endIndex = startIndex + itemPerPage;

  const totalPages = Math.ceil(products.length / itemPerPage);  // Math.ceil -> next bigger whole number 

  // the from data will get slice from table like .......  Page 1 -> item 0 to 9   |
  //                                                       Page 1 -> item 10 to 19 |  
  const currentItem = products.slice(startIndex, endIndex)


  // LOAD DATA
  const loadData = () => {
    axios.get(productApi + "/")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  // DELETE PRODUCT
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios
        .delete(`${productApi}/${id}`)
        .then(() => {
          setProducts((prev) =>
            prev.filter((item) => item.id !== id)
          );
          loadData();
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between my-3">
        <h4>Products</h4>
        <Link to="/admin/addproduct" className="btn btn-primary">
          Add Product
        </Link>
      </div>

      <div className="table-responsive p-4 pt-2">
        <table className="table table-striped table-hover my-2">
          <thead>
            <tr className="text-white bg-dark">
              <th>#</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {currentItem.map((item, index) => (
              <tr
                key={item.id}
                style={{ backgroundColor: "rgba(222, 128, 109, 0.31)" }}
              >
                <th>{index + 1}</th>

                <td className="p-1">
                  <img
                    src={item.img}
                    alt={item.name}
                    style={{
                      width: "90px",
                      height: "90px",
                      objectFit: "contain",
                    }}
                  />
                </td>

                <td className="pt-3">{item.name}</td>
                <td className="pt-3">₹{item.price}</td>
                <td className="pt-3">{item.category}</td>

                <td className="pt-3">
                  <Link
                    to={"/admin/addproduct/" + item.id}
                    className="btn btn-primary btn-md m-1"
                  >
                    <HiPencilSquare className="fs-5 text-white mb-1" />
                  </Link>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="btn btn-danger btn-md m-1"
                  >
                    <TbTrashXFilled className="fs-5 text-white mb-1" />
                  </button>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination part  ......................................................................................*/}

        {/* <ul>
          {currentItem.map(item =>
          (<li key={item.id}> {item.name}</li>
          ))}
        </ul> */}

        <button onClick={() => {
          setCurrentPage(prevPage => prevPage - 1)
        }}
          disabled={currentPage === 1}>
          Previous

        </button>
        {
          totalPages > 1 && Array.from({ length: totalPages }, (_, i) => (
            <button key={i} onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))
        }

        <button onClick={() =>
          setCurrentPage(prevPage => prevPage + 1)
        }
          disabled={currentPage === totalPages}>
          Next
        </button>



      </div>
    </div>
  );
}

export default AllProduct;
