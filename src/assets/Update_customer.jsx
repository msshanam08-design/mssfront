import React, { useEffect, useState } from 'react'
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Update_customer = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const[updatecustomer,setupdatecustomer]=useState({
        name:'',
        email:'',
        password:'',
        phonenumber:'',
        age:'',
        gender:''
    })
  const user = JSON.parse(localStorage.getItem('user'))

    useEffect(()=>{
        axios.get(`http://127.0.0.1:8000/api/handle_update_customer/${user.id}/`
        )
        .then((res)=>{
          console.log("api.data:",res.data);
            setupdatecustomer(res.data)
        })
        .catch((error)=>{
            console.log(error);
        });
    },[user.id]);
const handlechange = (e)=>{
  setupdatecustomer({
    ...updatecustomer,
    [e.target.name]:e.target.value
  });
};
const customersubmit = async(e)=>{
  e.preventDefault();
    try{
        const response = await axios.put(`http://127.0.0.1:8000/api/handle_update_customer/${user.id}/`,
            updatecustomer,
        )
        localStorage.setItem("user",JSON.stringify(response.data));
        alert("customer detailed updated");
        navigate(`/`)
    }catch(error){
        console.log(error);
    }
};
  return (
    <>
    <div style={{display:'flex',justifyContent:'center'}}>
        <div style={{margin:'50px',boxShadow:'0px 4px 8px black',padding:'20px',color:'white',width:'700px'}}>
        <h1 style={{fontFamily:'-moz-initial',color:'blue'}}>Customer Registration</h1>
        <Form onSubmit={customersubmit}>
          <Form.Group as={Row} className="mb-3" >
            <Form.Label column sm="2">
             <strong> name </strong>
            </Form.Label>
            <Col sm="10">
              <Form.Control type='name' placeholder="Enter the Name" 
              value={updatecustomer.name}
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
              value={updatecustomer.email}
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
              value={updatecustomer.password}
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
              value={updatecustomer.phonenumber}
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
              value={updatecustomer.age}
              onChange={handlechange}
              name="age"/>
            </Col>
          </Form.Group>
    
          <Form.Select as={Row} className="mb-3"
          value={updatecustomer.gender}
          onChange={handlechange}
          name="gender">
          <option>gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </Form.Select>
    
<div style={{display:'flex',justifyContent:'center'}}>
        <Button variant="primary" style={{boxShadow:"0px 4px 4px black",margin:'10px'}} type='submit'>Submitted</Button>
    
</div>    
        </Form>
        </div>
        </div>
    </>
  )
}

export default Update_customer

