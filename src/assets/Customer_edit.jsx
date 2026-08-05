import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Customer_edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));
    const[changedetails,setchangedetails]=useState({
    customer_name:"",
    customer_email:"",
    customer_PhoneNumber:"",
    customer_address:"",
    quantity:1 
    });
    useEffect(()=>{
        axios.get(`http://127.0.0.1:8000/api/change_customer_details/${id}/`)
        .then((res)=>{
          setchangedetails(res.data)
        })
        .catch((error)=>{
          console.log("error:",error);
        });
    },[id]);
    const handlechange = (e)=>{
      const { name, value } = e.target;

      setchangedetails({
        ...changedetails,
        [name]:value,
      });
    };
    const handlesave = async(e)=>{
      try{
      const response = await axios.put(`http://127.0.0.1:8000/api/update_customer_details/${id}/`,
        {
          customer:changedetails.customer_id,
          ...changedetails
        }
      );
      alert("Details changed successfully")
      navigate(`/customer_orders/${user.id}`);
      }catch(error){
        console.log(error)
      }
    };
  return (
    <>
    <div style={{backgroundColor:'lightblue',margin:'10px',borderRadius:'10px'}}>
    <div>
      <h1 style={{display:'flex',justifyContent:'space-between',fontFamily:'fangsong'}}>
        <span style={{fontFamily:'fantasy',color:'ButtonShadow', fontSize:'50px', margin:'10px'}}>Orders</span>
        <span style={{margin:'10px'}}>
          <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'10%',borderRadius:'50%'}}/>{user?.name}
        </span>
        </h1>
        </div>
    </div>
    <div style={{display:'flex',justifyContent:'center'}}>
    <div>
    <div style={{color:'white',margin:'50px'}}>
        <h1>Change Details</h1>
    <Form onSubmit={(e)=>{e.preventDefault();handlesave(id);}}>
     <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          name
        </Form.Label>
        <Col sm="10">
          <Form.Control type='text' placeholder="Enter the Name"
          name="customer_name"
          onChange={handlechange}
          value={changedetails.customer_name}/>
        </Col>
      </Form.Group>

       <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          email
        </Form.Label>
        <Col sm="10">
          <Form.Control type='email' placeholder="Enter the email" 
        name="customer_email"
       onChange={handlechange}
       value={changedetails.customer_email}/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
          phonenumber
        </Form.Label>
        <Col sm="10">
          <Form.Control type='number' placeholder="Enter the Number"
        name="customer_number"
      onChange={handlechange}
      value={changedetails.customer_PhoneNumber}/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
          address
        </Form.Label>
        <Col sm="10">
          <Form.Control type='text' placeholder="Enter the address"
        name="customer_address"
      onChange={handlechange}
      value={changedetails.customer_address}/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
          quantity
        </Form.Label>
        <Col sm="10">
          <Form.Control type='number' placeholder="Enter the Quantity"
        name="quantity"
        onChange={handlechange}
        value={changedetails.quantity}/>
        </Col>
      </Form.Group>

      <Button  type='submit'variant='secondary'>Saven Changes</Button>
        </Form>
        </div>
      </div>
      </div>
    </>
  )
}

export default Customer_edit