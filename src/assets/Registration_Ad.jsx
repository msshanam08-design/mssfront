import React, { useState } from 'react'
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button'
import{ useNavigate} from 'react-router-dom'
import axios from 'axios'

const Registration_Ad = () => {
const usenavi4 = useNavigate();
const handlednavi =()=>{
  usenavi4('/admin_login')
}
const[formdata, setformdata]=useState({
  name:"",
  email:"",
  password:"",
  phonenumber:"",
  age:"",
  gender:"",
  designation:""
});

const handlechange =(e)=>{
  setformdata({
    ...formdata,
    [e.target.name]: e.target.value
  });
};

const handlesubmitted = async (e)=>{
  e.preventDefault();

  try{
    const response = await axios.post(
      "http://127.0.0.1:8000/api/Login_form/",formdata
    );

    alert(response.data.message);
    console.log(response.data);
  }
  catch(error){
    console.log("Error Response:", error.response.data);
    console.error(error);
    
  }
};
  return (
    <>
    <div style={{display:'flex',justifyContent:'center'}}>
    <div style={{margin:'50px',boxShadow:'0px 4px 8px black',padding:'20px',width:'700px'}}>
      <h1 style={{fontFamily:'-moz-initial',color:'blue'}}>Admin Registration</h1>
    <Form onSubmit={handlesubmitted} style={{color:'white'}}>
      <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
        <strong>  name </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='name' placeholder="Enter the Name" 
          value={formdata.name}
          onChange={handlechange}
          name="name"/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3" >
        <Form.Label column sm="2">
         <strong> email</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type='email' placeholder="Enter the Email" 
        value={formdata.email}
        onChange={handlechange}
        name="email"/>
        </Col>
      </Form.Group>

      <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
        <strong>  password </strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type="password" placeholder="Enter the Password"
          value={formdata.password}
          onChange={handlechange}
          name="password"
          autoComplete='current-password'/>
        </Col>
      </Form.Group>

        <Form.Group as={Row} className="mb-3">
        <Form.Label column sm="2">
        <strong>  phonenumber</strong>
        </Form.Label>
        <Col sm="10">
          <Form.Control type="number" placeholder="Enter the Phone Number" 
          value={formdata.phonenumber}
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
          value={formdata.age}
          onChange={handlechange}
          name="age"/>
        </Col>
      </Form.Group>

      <Form.Select as={Row} className="mb-3"
      value={formdata.gender} 
      onChange={handlechange}
      name="gender">
      <option>gender</option>
      <option value="Male">Male</option>
      <option value="Female">Female</option>
      <option value="Other">Other</option>
    </Form.Select>

     <Form.Select as={Row} className="mb-3"
     value={formdata.designation}
     onChange={handlechange}
     name="designation">
      <option>designation</option>
      <option value="admin">admin</option>
      <option value="Employee">Employee</option>
    </Form.Select>

<div style={{display:'flex',justifyContent:'center'}}>
    <Button variant="primary" style={{margin:'10px'}} type='submit'>Submitted</Button>

    <Button variant="danger"onClick={handlednavi}>Already Having an account</Button>
</div>
    </Form>
    </div>
    </div>
    </>
  )
}

export default Registration_Ad