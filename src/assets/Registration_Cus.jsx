import React, { useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button'
import{ useNavigate} from 'react-router-dom'
import axios from 'axios';

const Registration_Cus = () => {
   const usenavi4= useNavigate()
    const handlenavii =()=>{
      usenavi4("/customer_login")
    }
  const[Formdata,setFormdata]=useState({
    name:"",
    email:"",
    password:"",
    phonenumber:"",
    age:"",
    gender:"",
  });
  const handlechange =(e)=>{
    setFormdata({
      ...Formdata,
      [e.target.name]: e.target.value
    });
  };
  const handlesubmit = async (e)=>{
    e.preventDefault();

    try{
      const response = await axios.post(
        'http://127.0.0.1:8000/api/Customer_login/',Formdata
      );
      alert(response.data.message);
      console.log(response.data)
    }
    catch(error){
      console.log("Error Response:",error.response.data);
      console.log(error);
    }
  };
  return (
    <>
    <div style={{display:'flex',justifyContent:'center'}}>
        <div style={{margin:'50px',boxShadow:'0px 4px 8px black',padding:'20px',color:'white',width:'700px'}}>
        <h1 style={{fontFamily:'-moz-initial',color:'blue'}}>Customer Registration</h1>
        <Form onSubmit={handlesubmit}>
          <Form.Group as={Row} className="mb-3" >
            <Form.Label column sm="2">
             <strong> name </strong>
            </Form.Label>
            <Col sm="10">
              <Form.Control type='name' placeholder="Enter the Name" 
              value={Formdata.name}
              onChange={handlechange}
              name="name"/>
            </Col>
          </Form.Group>
    
          <Form.Group as={Row} className="mb-3" >
            <Form.Label column sm="2">
             <strong>  email </strong>
            </Form.Label>
            <Col sm="10">
              <Form.Control type='email' placeholder="Enter the Email"
              value={Formdata.email}
              onChange={handlechange}
              name="email"/>
            </Col>
          </Form.Group>
    
          <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              <strong> password </strong>
            </Form.Label>
            <Col sm="10">
              <Form.Control type="password" placeholder="Enter the Password" 
              value={Formdata.password}
              onChange={handlechange}
              name="password"/>
            </Col>
          </Form.Group>
    
            <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
             <strong>  phonenumber </strong>
            </Form.Label>
            <Col sm="10">
              <Form.Control type="number" placeholder="Enter the Phone Number"
              value={Formdata.phonenumber}
              onChange={handlechange}
              name="phonenumber"/>
            </Col>
          </Form.Group>
    
            <Form.Group as={Row} className="mb-3">
            <Form.Label column sm="2">
              <strong> age </strong>
            </Form.Label>
            <Col sm="10">
              <Form.Control type="number" placeholder="Enter the Age" 
              value={Formdata.age}
              onChange={handlechange}
              name="age"/>
            </Col>
          </Form.Group>
    
          <Form.Select as={Row} className="mb-3"
          value={Formdata.gender}
          onChange={handlechange}
          name="gender">
          <option>gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </Form.Select>
    
<div style={{display:'flex',justifyContent:'center'}}>
        <Button variant="primary" style={{boxShadow:"0px 4px 4px black",margin:'10px'}} type='submit'>Submitted</Button>
    
        <Button variant="danger"onClick={handlenavii}>Already Having an account</Button>
</div>    
        </Form>
        </div>
        </div>
        </>
  )
}

export default Registration_Cus