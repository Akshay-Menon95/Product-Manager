import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [products, setProducts] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [product, setProduct] = useState("")
  const [price, setPrice] = useState("")
  const [editProduct, setEditProduct] = useState("")
  const [editPrice, setEditPrice] = useState("")
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("success")

  useEffect(() => {
    axios.get("/product/")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((error) => {
        console.error("Failed to fetch products:", error);
        setMessage("Products could not be loaded.");
        setMessageType("success");
      });
  }, [])

  const postData = () => {
    if (!product || !price) {
      setMessage("Enter product name and price before adding.");
      setMessageType("error");
      return;
    }

    axios.post("/product/", {
        name: product,
        price: price
      })
      .then((res) => {
        setProducts([...products, res.data]);
        setProduct("");
        setPrice("");
        setMessage("Product added successfully.");
        setMessageType("success");
      })
      .catch((error) => {
        console.error(error);
        setMessage("Product was not added.");
        setMessageType("success");
      });
  };

  const putData = () => {
    if (!editingId) {
      setMessage("Select a product to edit.");
      setMessageType("success");
      return;
    }

    if (!editProduct || !editPrice) {
      setMessage("Enter product name and price before updating.");
      setMessageType("error");
      return;
    }

    axios.put(`/product/${editingId}/`, {
        name: editProduct,
        price: editPrice
      })
      .then((res) => {
        setProducts(products.map(p => p.id === editingId ? res.data : p));
        setEditingId(null);
        setEditProduct("");
        setEditPrice("");
        setMessage("Product updated successfully.");
        setMessageType("success");
      })
      .catch((error) => {
        console.error(error);
        setMessage("Product was not updated.");
        setMessageType("success");
      });
  };

  const editData = (p) => {
    setEditingId(p.id);
    setEditProduct(p.name);
    setEditPrice(p.price);
    setMessage("Edit the product inside its card.");
    setMessageType("success");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditProduct("");
    setEditPrice("");
    setMessage("");
  };

  const deleteData = (id) => {
    axios.delete(`/product/${id}/`)
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
        if (editingId === id) {
          setEditingId(null);
          setEditProduct("");
          setEditPrice("");
        }
        setMessage("Product deleted successfully.");
        setMessageType("success");
      })
      .catch((error) => {
        console.error(error);
        setMessage("Product was not deleted.");
        setMessageType("success");
      });
  };

  return (
    <div className="app">
      <main className="page-card">
        <h1 className="title">Products Manager</h1>
        <p className="subtitle">Add, edit and delete products</p>
      
        <div className="form-box">
          <h3>Add Product</h3>
          <div className="add-row">
            <input
              className="input-box"
              type="text"
              placeholder="Product Name"
              value={product}
              onChange={(e) => setProduct(e.target.value)}
            />
            <input
              className="input-box"
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <button className="btn post-btn" onClick={postData}>Add Product</button>
          </div>
        </div>

        {message && <p className={`message-text ${messageType === "error" ? "error-text" : ""}`}>{message}</p>}

        <div className="products-grid">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              {editingId === p.id ? (
                <div className="edit-panel">
                  <p className="product-id">ID: {p.id}</p>
                  <input
                    className="input-box small-input"
                    type="text"
                    value={editProduct}
                    onChange={(e) => setEditProduct(e.target.value)}
                  />
                  <input
                    className="input-box small-input"
                    type="number"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                  />
                  <div className="card-actions">
                    <button className="btn update-btn" onClick={putData}>Update</button>
                    <button className="btn cancel-btn" onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="product-info">
                    <p className="product-id">ID: {p.id}</p>
                    <h2>{p.name}</h2>
                    <p>Price: {p.price}</p>
                  </div>
                  <div className="card-actions">
                    <button className="btn edit-btn" onClick={() => editData(p)}>Edit</button>
                    <button className="btn delete-btn" onClick={() => deleteData(p.id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
