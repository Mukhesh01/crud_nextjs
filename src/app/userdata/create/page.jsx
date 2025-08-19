"use client"; // ✅ important for form & events
import tableStyle from './create.module.css'
import { useState } from "react";
import Link from 'next/link'

const url = "http://localhost:5000/api/products";

const CreatePost = () => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProduct = { name, quantity, price };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newProduct),
    });

    if (response.ok) {
      alert("Product created successfully!");
      setName("");
      setQuantity("");
      setPrice("");
    } else {
      alert("Failed to create product");
    }
  };

  return (
    <div className={tableStyle.postContainer}>
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <button type="submit">Create Product</button>
        <button type="submit" className={tableStyle.btn2}><Link href='/userdata' className={tableStyle.btn1}>Back</Link></button>
      </form>
    </div>
  );
};

export default CreatePost;
