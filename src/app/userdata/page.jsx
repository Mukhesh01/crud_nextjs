
'use client'

import React, { useEffect, useState } from 'react'
import tableStyle from './table.module.css'
import Link from "next/link"


//const url = "https://jsonplaceholder.typicode.com/posts"


const url = "http://localhost:5000/api/products"

const [products, setProducts] = useState([]);

export const sampleData = async () =>{


    const response = await fetch(url);
    return response.json()
}




const page = async () => {
    
   const data = await sampleData()

   
   console.log("checking for sampledata", data);

   

   return (
    <div>
      <h1>Bakery Posts</h1>
      <Link href="/userdata/create" className={tableStyle.create_post}>
        Create Posts
      </Link>

      <table className={tableStyle.table1}>
        <thead>
          <tr>
            <th className={tableStyle.th1}>ID</th>
            <th className={tableStyle.th1}>NAME</th>
            <th className={tableStyle.th1}>QUANTITY</th>
            <th className={tableStyle.th1}>PRICE</th>
            <th className={tableStyle.th1}>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item._id}>
              <td className={tableStyle.td1}>{item._id}</td>
              <td className={tableStyle.td1}>{item.name}</td>
              <td className={tableStyle.td1}>{item.quantity}</td>
              <td className={tableStyle.td1}>{item.price}</td>
              <td className={tableStyle.td1}>
                {/* <button type="button" className="btn btn-primary">
                  Read
                </button> */}
                
                    <button type="button" className="btn btn-warning">
                    <Link href="/userdata/edit"> Edit</Link>
                    </button>
                 
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(item._id)} 
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default page

