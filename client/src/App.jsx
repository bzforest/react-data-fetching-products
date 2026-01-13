import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);

  async function getData() {
    let response = await axios.get(`http://localhost:4001/products`);
    console.log(response);
    setProducts(response.data.data);
  }

  async function deleteProduct(id) {
    let response = await axios.delete(`http://localhost:4001/products/${id}`);
    setProducts((productsLeft) =>
      productsLeft.filter((product) => product.id !== id)
    );
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product">
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="350"
                height="350"
              />
            </div>

            <div className="product-detail">
              <h1>Product name: {product.name}</h1>
              <h2>Product price: {product.price}</h2>
              <p>Product description: {product.description}</p>
            </div>

            <button
              className="delete-button"
              onClick={() => deleteProduct(product.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
