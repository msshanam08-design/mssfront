

import React, { useEffect } from 'react'
import { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import InputGroup from 'react-bootstrap/InputGroup';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';

const Order = () => {
    const navigate =useNavigate();
    const navi =useNavigate();
  const{ id} = useParams();
  const [payment,setpayment]=useState({
    accountnumber:'',
    pinnumber:''
  });
  const user = JSON.parse(localStorage.getItem("user"));
  const [product, setproduct]=useState(null);
  const [showpop,setshowpop]=useState(false);
  const[order,setorder]=useState({
    customer_name:"",
    customer_email:"",
    customer_number:"",
    customer_address:"",
    quantity:1 
  });
  
  useEffect(()=>{
    fetchProduct();
  },[id]);

  const handlepayment = async()=>{
    try{
      const response =await axios.post("http://127.0.0.1:8000/api/payment_order/",
        {
          product_id:product.id,
          quantity:order.quantity
        }
      );

      const data = response.data;
      console.log(response.data);

      if(!response.data || !response.data.key){
        console.error("Invalid response from backend");
        return;
      }
      const options ={
        key:data.key,
        amount:data.amount,
        currency:data.currency,
        order_id:data.order_id,
        name: "MSS Company",
       

        description:product.name,

        prefill:{
          name:order.customer_name,
          email:order.customer_email,
          contact:order.customer_number
        },

        handler: async function(response){
          const verify = await axios.post(
            "http://127.0.0.1:8000/api/verify_payment/",
            {
              razorpay_order_id:
              response.razorpay_order_id,

              razorpay_payment_id:
              response.razorpay_payment_id,

              razorpay_signature:
              response.razorpay_signature
            }
          );

          if(verify.data.success){
            await axios.post(`http://127.0.0.1:8000/api/place_order/${product.id}/`,
              order
            );
            alert('payment successfull');

            navigate(`/customer_orders/${id}`);
          }
        },

        theme:{
          color:'#3399cc'
        }
      }

      const razor = new window.Razorpay(
        options
      );
      razor.open();
    }catch(error){
      console.log(error);
      alert("payment failed")
    }
  };
  const fetchProduct = async ()=>{
    try{
      const response = await axios.get(
        `http://127.0.0.1:8000/api/products/${id}/`
      );

      setproduct(response.data);
    }catch(error){
      console.log(error);
    }
  };
  const handlechange =(e)=>{
    setorder({
      ...order,
      [e.target.name]:e.target.value
    });
  };
  if (!product) {
  return <h3>Loading...</h3>;
}
  
  return (
    <>
    <div style={{backgroundColor:'lightblue',margin:'10px',borderRadius:'10px'}}>
    <div>
      <h1 style={{display:'flex',justifyContent:'space-between',fontFamily:'fangsong'}}>
        <span style={{fontFamily:'fantasy',color:'ButtonShadow', fontSize:'50px', margin:'10px'}}>Orders</span>
        <span style={{margin:'10px'}}>
          <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'30%',borderRadius:'50%'}}/>{user?.name}
        </span>
        </h1>
        </div>
    </div>
    
    <div style={{display:'flex',justifyContent:'center',margin:'20px'}}>
    <div style={{marginTop:'200px'}}>
    <div style={{padding:'10px',backgroundColor:'lightblue',width:'300px',boxShadow:'0px 4px 4px black',borderRadius:'50px',justifyContnts:'center'}}>
    <img style={{borderRadius:'20px',marginLeft:'35px'}}
    src={`http://127.0.0.1:8000${product.image}`}
    width="200"/>

    <h3>{product.name}</h3>
    <h4>{product.price}</h4>
    </div>
    </div>
   <div style={{width:'500px', margin :'20px'}}>
    <div style={{ boxShadow:'0px 4px 8px black',borderRadius:'20px', padding:'30px',color:'white'}}>
      <h1>Customer Details</h1>
    <Form>
     <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="3">
         <strong> name: </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='text' placeholder="Enter the Name"
          name="customer_name"
          onChange={handlechange}
          value={order.customer_name}/>
        </Col>
      </Form.Group>

       <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="3">
        <strong>  email: </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='email' placeholder="Enter the email" 
        name="customer_email"
       onChange={handlechange}
       value={order.customer_email}/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="3">
        <strong>  phonenumber: </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='number' placeholder="Enter the Number"
        name="customer_number"
      onChange={handlechange}
      value={order.customer_number}/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="3">
        <strong>  address: </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='text' placeholder="Enter the address"
        name="customer_address"
      onChange={handlechange}
      value={order.customer_address}/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="3">
        <strong>  quantity: </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='number' placeholder="Enter the Quantity"
        name="quantity"
        onChange={handlechange}
        value={order.quantity}/>
        </Col>
      </Form.Group>
      
      <Button type="button" variant='primary' style={{margin:'10px'}} onClick={()=>setshowpop(true)}>Paynow</Button>
      </Form>
      </div>
      {showpop &&(
        <div style={{position:'fixed',top:0,left:0,width:"100%",height:'100%',
          display:'flex',justifyContent:'center',alignItems:'center',
          background:"rgba(0,0,0,0.3)",
          backdropFilter:'blur(8px)',
          

          
        }}>
          <div className='popup-box'>
            <h1>Pay Now</h1>
        
      <Button type='button'onClick={handlepayment}>Pay now ${product.price*order.quantity}</Button>
      </div>
      </div>
      )}
      </div>
      </div>
      
    
    </>
  )

};
export default Order 