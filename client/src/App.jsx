import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [getProduct, setGetProduct] = useState([]);
  const [status , setStatus] = useState("")

  useEffect(() => {
    productList();
  }, []);

  const productList = async () => {
    setStatus("Loading...")
    try {
    const respons = await axios.get("http://localhost:4001/products");
    setGetProduct(respons.data.data);
    setStatus("");
    } catch (error) {
      setStatus("Fetching Error...")
      console.log(error)
    }
  };

  const productDelete = async (id) => {
    await axios.delete(`http://localhost:4001/products/${id}`);
    productList();          //  เรีนก get productList ข้างบนมาแสดงแทนสิ่งที่ลบไป
  };

  return (
    <div className="App">
      <div className="app-wrapper">
       <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">

      {status && <h2>{status}</h2>}
        {getProduct.map((item) => (
          <div className="product" key={item.id}>
            <div className="product-preview">
              <img
                src={item.image}
                alt="some product"
                width="350"
                height="350"
              />
            </div>

            <div className="product-detail">
              <h1>Product name: {item.name}</h1>
              <h2>Product price: {item.price} Baht</h2>
              <p>Product description: {item.description}</p>
            </div>

            <button className="delete-button" onClick={() => productDelete(item.id)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
