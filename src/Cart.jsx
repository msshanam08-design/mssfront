import axios from 'axios';
import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import CardFooter from "react-bootstrap/CardFooter";
import { useNavigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';

const Cart = () => {
  const use1 =useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleorder =()=>{
  use1('/ordernow')
  }
  const mainpage =()=>{
    use1('/')
  }
  const [cart,setcart]=useState([]);
  
  useEffect(()=>{
  fetchcart();
  },[]);
  
  const fetchcart = async()=>{
    const response = await axios.get(
    'http://127.0.0.1:8000/api/cart/'
    );
    setcart(response.data);
  }
  const handlecartdelete =async(id)=>{
        try{
        await axios.delete(`http://127.0.0.1:8000/api/delete_cart/${id}/`);
        
    
        setcart(
          cart.filter((item)=>item.id !== id)
        );
        alert('Cart deleted Successfully');
        use1('/')
        }catch(error){
          console.log(error);
        }
    }
  
  return (
  <>
  <div style={{backgroundColor:'lightblue',margin:'10px',borderRadius:'10px'}}>
    <div>
      <h1 style={{display:'flex',justifyContent:'space-between',fontFamily:'fangsong'}}>
        <span style={{fontFamily:'fantasy',color:'ButtonShadow', fontSize:'40px', margin:'10px',display:'flex'}}>Cart</span>
        <span style={{margin:'10px'}}>
          <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'30%',borderRadius:'50%'}}/>{user?.name}
        </span>
        </h1>
        </div>
    </div>

<div className='row' 
  style={{display:'flex',flexDirection:'column',gap:'20px',flex:'1',padding:'20px'}}>
    {cart.map((item)=>(

        <Card style={{display:'flex',flexDirection:'row',width:'100%',margin:'0 auto',padding:'10px',borderRadius:'15px',backgroundColor:'lightgreen',objectFit:'cover'}}
      key={item.id} className='box'>

      <Card.Img variant="top" 
      src={`http://127.0.0.1:8000/${item.product_image}`} style={{height:'100%',width:'250px',objectFit:'cover',borderRadius:'25%',margin:'5px'}}/>
      
      <Card.Text 
      style={{fontFamily:'fantasy',fontSize:'20px',color:'blue',textDecoration:'underline'}}>
        {item.product_category}
      </Card.Text>
      
      <Card.Body>
        
        <Card.Title style={{fontFamily:'cursive',color:'purple'}}>
          {item.product_name}
        </Card.Title>
        
        <Card.Text>
          {item.product_description}
        </Card.Text>
      
      <CardFooter>
        ${item.product_price}
      </CardFooter>
      
      <Button variant='primary' onClick={handleorder}  style={{marginRight:'10px'}}>Order now</Button>

      <Button variant='danger'onClick={()=>handlecartdelete(item.id)}
        style={{ width:'100px'}}
              >Cancel</Button>
      </Card.Body>
    </Card>
      ))
  }
  
     
</div>

{(!cart || cart.length === 0)? (
    
<div
  style={{
      color:'white',
     margin:'200px',
      borderRadius:'25%',
      textAlign: "center",
      marginTop: "50px",
      fontSize: "20px",
      fontWeight: "bold"
     }}
    >
      <h1 style={{fontFamily:'fangsong',color:'Blue',}}>Please add the Products</h1>
      <Button variant='warning' onClick={mainpage}>Choose the Product First</Button>
    <div>
      </div>
        </div>
  ):null}
    </>
    
  );
};

export default Cart