import React, { useEffect } from 'react'
import { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
const Customer_orders = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate= useNavigate();
  const handledelete =async(id)=>{
       console.log("Deleting Order id:",id);
    try{
    await axios.delete(`http://127.0.0.1:8000/api/delete_order/${id}/`);
 
    setcustomerorder(
      customerorder.filter((item)=>item.id !== id)
    );
    alert('Order Cancelled Successfully your amount will be back within 4 days');
    navigate('/')
    }catch(error){
      console.log(error);
    }
}
const handlechange = (id)=>{
  navigate(`/customer_edit/${user.id}`);
};

  const{id} = useParams();
  const[customerorder, setcustomerorder]=useState([])
  useEffect(()=>{
    axios.get(`http://127.0.0.1:8000/api/get_all_orders/${id}/`)
    .then((res)=>{
      setcustomerorder(res.data);
    })
    .catch((error)=>{
      console.log(error);
    })
  },[id])

  return (
    <>
    <div style={{backgroundColor:'lightblue',margin:'10px',borderRadius:'10px'}}>
    <div>
      <h1 style={{display:'flex',justifyContent:'space-between',fontFamily:'fangsong'}}>
        <span style={{fontFamily:'fantasy',color:'ButtonShadow', fontSize:'50px', margin:'10px'}}> Customer Orders</span>
        <span style={{margin:'10px'}}>
          <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'10%',borderRadius:'50%'}}/>{user?.name}
        </span>
        </h1>
        </div>
    </div>
    
    
  
    {customerorder.map((item)=>(
    <Card key ={item.id} style={{height:'350px',width:'300px', margin:'20px', overflow:'scroll',
    boxShadow:'0px 4px 4px black',borderRadius:'20px', backgroundColor:'lightgreen'}}>
     <div> 
      <h2 style={{fontFamily:'fantasy',color:'yellow',padding:'10px'}}>Customer order</h2>
      </div>

    <div style={{display:'flex',justifyContent:'center'}}>
    <div >
    <img style={{borderRadius:'50px'}}
    src={`http://127.0.0.1:8000${item.product_image}`}
    width="100"/>

    <h3><strong>{item.product_name}</strong></h3>
    <h4><strong>{item.product_price}</strong></h4>
    </div>
    </div>
      <Card.Body  style={{fontFamily:'fangsong'}}>
        <h3>Name:{item.customer_name}</h3>

        <p> Email: {item.customer_email}</p>

        <p>PhoneNumber: {item.customer_number}</p>
        <p> Address: {item.customer_address}</p>
        <p> Quantity :{item.quantity}</p>
        <p> Status :{item.status}</p>

<div>
  <Button variant='danger'onClick={()=>handledelete(item.id)}
  style={{ width:'100px'}}
        >Cancel</Button>
  <Button onClick={()=>handlechange(item.id)}
    style={{marginLeft:"10px"}}>Change Details</Button>
</div>      
      </Card.Body>
    
      </Card>
      
    ))}
   
    </>
  )
}

export default Customer_orders