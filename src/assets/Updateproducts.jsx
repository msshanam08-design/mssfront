import React, { useEffect, useState } from 'react'
import FormSelect from 'react-bootstrap/esm/FormSelect'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/esm/Button';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const Updateproducts = () => {
  const { id }= useParams();
  const usenavi4=useNavigate()
  const use5 = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const[updateproduct, setupdateproduct]= useState({
    "image":"",
    "category":"",
    "name":"",
    "description":"",
    "price":""
  });
  useEffect(()=>{
  axios.get(`http://127.0.0.1:8000/api/products/${id}/`)
  .then((res)=>{
    setupdateproduct(res.data);
  })
  .catch((error)=>{
    console.log(error)
  });
  },[])

  const handlechange =(e)=>{
    setupdateproduct({
      ...updateproduct,
      [e.target.name]:e.target.value
    });
  };
  const handleImage = (e)=>{
    setupdateproduct({
      ...updateproduct,
      image:e.target.files[0],
    });
  };
  const handlesubmit = async (e)=>{
    e.preventDefault();

    const formdata = new FormData();

    if(updateproduct.image instanceof File){
    formdata.append("image",updateproduct.image);
    }
    formdata.append("category",updateproduct.category);
    formdata.append("name",updateproduct.name);
    formdata.append("description",updateproduct.description);
    formdata.append("price",updateproduct.price);
    try{
      await axios.put(`http://127.0.0.1:8000/api/update_products/${id}/`,formdata,
      {
        headers:{
          "Content-Type":"multipart/form-data",
        },
      }
      );
      alert("Product Added Successfully");
      setTimeout(()=>{
      use5('/');
      },2000)
    }catch(error){
      console.log("Error:",error.response?.data);
    }
  };
  return (
    <>
    <div style={{backgroundColor:'lightblue',margin:'20px',borderRadius:'10px'}}>
    <div>
      <h1 style={{display:'flex',justifyContent:'space-between',fontFamily:'fangsong'}}>
        <span style={{fontFamily:'fantasy',color:'ButtonShadow', fontSize:'50px', margin:'10px'}}>Update Product</span>
        <span style={{margin:'10px',display:'flex'}}>
          <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'30%',borderRadius:'50%'}}/> <h3>{user?.name}</h3>
        </span>
        </h1>
        </div>
    </div>

    <div style={{margin:'50px', boxShadow:'0px 4px 8px black',borderRadius:'20px', padding:'30px'}}>
    <Form onSubmit={handlesubmit}>
     <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          image
        </Form.Label>
        <Col sm="10">
          <Form.Control type='file' placeholder="Enter the Image"
          onChange={handleImage}
          name="image"/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          category
        </Form.Label>
        <Col sm="10">
        <FormSelect
         value={updateproduct.category}
        onChange={handlechange}
        name="category">
            <option value="">Select the Category</option>
            <option value="Mens">Mens</option>
            <option value="Womens">Womens</option>
            <option value="Kids">Kids</option>
            <option value="Toys">Toys</option>
            <option value="Jwellery">jwellery</option>
            <option value="HomeAppliances">Home Appliances</option>
            <option value="KitchenAppliances">Kitchen Appliances</option>
            <option value="Beauty">Beauty Products</option>
            <option value="Electronics">Electronics</option>
        </FormSelect>
        </Col>
      </Form.Group>

       <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          name
        </Form.Label>
        <Col sm="10">
          <Form.Control type='name' placeholder="Enter the Name"
          value={updateproduct.name}
          onChange={handlechange}
          name="name"/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          description
        </Form.Label>
        <Col sm="10">
          <Form.Control type='text' placeholder="Description"
          value={updateproduct.description}
          onChange={handlechange}
          name="description"/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          price
        </Form.Label>
        <Col sm="10">
          <Form.Control type='number' placeholder="Enter the Price"
          value={updateproduct.price}
          onChange={handlechange}
          name='price'/>
        </Col>
      </Form.Group>

      <Button variant='primary' type='submit'>Submit</Button>
      </Form>
      </div>
    </>
  )
}

export default Updateproducts