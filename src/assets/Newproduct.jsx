import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import FormSelect from 'react-bootstrap/FormSelect';
import { useNavigate } from 'react-router-dom';


const Newproduct = () => {
  const usenavi5 = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [newdata , setnewdata] = useState({
    image:null,
    category:"",
    name:"",
    description:"",
    price:""
  });
  const handlechange = (e)=>{
    const{name , value} = e.target;

    setnewdata({
      ...newdata,
      [name]: value,
    });
  };

  const handleImage = (e)=>{
    setnewdata({
      ...newdata,
      image:e.target.files[0],
    });
  };
  const handlesubmit = async (e)=>{
    e.preventDefault();

    const data = new FormData();
    data.append("image",newdata.image);
    data.append("category",newdata.category);
    data.append("name",newdata.name);
    data.append("description",newdata.description);
    data.append("price",newdata.price);

    try{
      const response = await axios.post(
        "http://127.0.0.1:8000/api/products/add/",
        data,
        {
          headers:{
            "Content-Type":"multipart/form-data"
          },
        },
      );
      console.log(response.data);
      alert("Product Added Successfully");
      usenavi5('/')

    }catch(error){
      console.log(error);

    }
  };
  return (
    <>
    <div style={{backgroundColor:'lightblue',margin:'20px',borderRadius:'10px'}}>
    <div>
      <h1 style={{display:'flex',justifyContent:'space-between',fontFamily:'fangsong'}}>
        <span style={{fontFamily:'fantasy',color:'ButtonShadow', fontSize:'50px', margin:'10px'}}>New Product</span>
        <span style={{margin:'10px',display:'flex',}}>
          <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'20%',borderRadius:'50%'}}/> <h3>{user?.name}</h3>
        </span>
        </h1>
        </div>
    </div>
    <div style={{margin:'30px',borderRadius:'10px'}}>
     <h1 style={{color:'white'}}>New Products</h1>
    <div style={{margin:'50px', boxShadow:'0px 4px 8px black',borderRadius:'20px', padding:'30px',color:'white',
      display:'flex',justifyContent:'center'
    }}>
    <Form onSubmit={handlesubmit}>
     <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
        <strong>  image</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='file' placeholder="Enter the Image"
          name="image"
          onChange={handleImage}/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
        <strong>  category</strong>
        </Form.Label>
        <Col sm="10">
        <FormSelect  
        name="category"
        value={newdata.category}
        onChange={handlechange}>
            <option value="">Select the Category</option>
            <option value="Mens">Mens</option>
            <option value="Womens">Womens</option>
            <option value="Kids">Kids</option>
            <option value="Toys">Toys</option>
            <option value="Jwellery">jwellery</option>
            <option value="Home Appliances">Home Appliances</option>
            <option value="Kitchen Appliances">Kitchen Appliances</option>
            <option value="Beauty">Beauty Products</option>
            <option value="Electronics">Electronics</option>
        </FormSelect>
        </Col>
      </Form.Group>

       <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
        <strong>  name</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='name' placeholder="Enter the Name" 
        name="name"
       value={newdata.name}
       onChange={handlechange}/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
        <strong>  description </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='text' placeholder="Description"
        name="description"
      value={newdata.description}
      onChange={handlechange}/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
        <strong>  price</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='number' placeholder="Enter the Price"
        name="price"
        value={newdata.price}
        onChange={handlechange}/>
        </Col>
      </Form.Group>

      <Button variant='primary' type='submit'>Submit</Button>
      </Form>
      </div>
</div>
    </>
  )
}

export default Newproduct