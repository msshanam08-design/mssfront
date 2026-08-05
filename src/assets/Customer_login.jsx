import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Customer_login = () => {
  const navi =useNavigate();
  const[email,setemail]=useState("");
  const[password,setpassword]=useState("");
  const handlesubmit2 = async (e)=>{
    e.preventDefault();

    try{
      const response = await axios.post(
        "http://127.0.0.1:8000/api/check_customer/",
        {
          email:email,
          password:password
        }
      );
      if (response.data.status){
        localStorage.setItem(
          "user",
          JSON.stringify(response.data)
        )
        navi("/")
      }
    else{
      alert("Customer Not Registered");
    }
    }catch(error){
      console.log(error);
    }
  };
  return (
    <>
    <div style={{display:'flex',justifyContent:'center'}}>
    <div style={{margin:'50px',boxShadow:'0px 4px 8px black',padding:'20px',color:'white',width:'500px'}}>
      <h1 style={{color:'blue'}}>Customer Login</h1>
    <Form onSubmit={handlesubmit2}>
    <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
          <strong> email</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='email' placeholder="Enter the Email"
          value={email}
          onChange={(e)=>setemail(e.target.value)}
          />
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
          <strong>password</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type="password" placeholder="Enter the Password"
          value={password}
          autoComplete='current-password'
          onChange={(e)=>setpassword(e.target.value)}/>
        </Col>
      </Form.Group>
<div style={{display:'flex',justifyContents:'center'}}>
      <Button type="submit">Login</Button>
</div>
      </Form>
      </div>
      </div>
    </>
  )
}

export default Customer_login