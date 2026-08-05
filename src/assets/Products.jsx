import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import axios from 'axios'
import CardFooter from 'react-bootstrap/CardFooter';
import { useNavigate } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Dropdown from 'react-bootstrap/Dropdown';
import logo1 from "../assets/logo1.png";
import DropdownToggle from 'react-bootstrap/esm/DropdownToggle';
import DropdownMenu from 'react-bootstrap/esm/DropdownMenu';
import DropdownItem from 'react-bootstrap/esm/DropdownItem';
import { FaStar } from "react-icons/fa";
import { FaSignOutAlt, FaTrashAlt } from "react-icons/fa";

const Products = () => {
  const use1 = useNavigate();
  
  const user = JSON.parse(localStorage.getItem('user'))

  const logout =()=>{
    localStorage.removeItem("user");
    window.location.href="/";
  } 
  const deletecus = async(user)=>{
  
    try{
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/delete_customer/${user.id}/`
      );
      alert(response.data.message);
      localStorage.removeItem("user");
      window.location.href="/";
      console.log(response.data);
    }catch(error){
      console.log(error);
    }
  };

  const handleupdate =(id)=>{
    use1(`/updateproducts/${id}`)
  }
  const handleorder =(id)=>{
    use1(`/ordernow/${id}`)
  }
  const[Products, setProducts]=useState([]);
  const[search,setsearch]=useState("");
  useEffect(()=>{
    fetchproducts();
  },[]);

  const fetchproducts = async ()=>{
    try{
      const response = await axios.get(
        "http://127.0.0.1:8000/api/products/"
      );

      setProducts(response.data);

    }catch (error){
      console.log("Error:",error);
    }
  };
  const handledelete = async(id)=>{
    try{
      await axios.delete(`http://127.0.0.1:8000/api/products/delete/${id}/`);
      setProducts(Products.filter((item)=>item.id !== id));

      alert("Product deleted Successfully");
    }catch(error){
      console.log(error);
    }
  };
 const handlecustomerupdate =()=>{
  use1(`/update_customer/${user.id}/`);
 }
 const[selectedCategory, setSelectedCategory]=useState("");
 const[minprice, setMinPrice]=useState("");
 const[maxprice, setMaxPrice]=useState("");

 const categories = [...new Set(Products.map((p)=>p.category))];

  const filteredProducts = Products.filter((product)=>{
    const categoryMatch =
    selectedCategory === "" ||
    product.category === selectedCategory;
  
  const searchMatch =
  product.category.toLowerCase().includes(search.toLowerCase());

  const minMatch =
  minprice === ""  || product.price>=Number(minprice);

  const maxMatch =
  maxprice === "" || product.price <= Number(maxprice);

  return categoryMatch && searchMatch && minMatch && maxMatch;
});
  const handlecart = async(productId)=>{
    try{
      const response=await axios.post(
        'http://127.0.0.1:8000/api/add_cart/',
        {
          product_id:productId
        }
      );
      console.log(response.data);
      alert("Product added to cart");
      use1('/cart');
    }catch(error){
      console.log(error);
    }
  }
const Adminlogin =()=>{
  use1('/registration_Ad')
}

const Customerlogin = ()=>{
  use1('/registration_Cus')
}
const topcart =()=>{
  use1('/cart')
}
const addnewproduct = ()=>{
  use1('/newproduct')
}
const[admin, setadmin]=useState([])
  useEffect(()=>{
    fetchOrders()
  },[]);

  const fetchOrders = async()=>{
    try{
      const res = await axios.get(
        `http://127.0.0.1:8000/api/admin_orders/`
      )
      console.log("Orders:",res.data)
      setadmin(res.data)
    }catch(error){
      console.log(error)
    }
  }
  
   const deleteAdmin = async(id)=>{
   
    try{
      const response = await axios.delete(
        `http://127.0.0.1:8000/api/delete_admin/${id}/`
      );
      alert(response.data.message);
      localStorage.removeItem("user");
      window.location.href="/";
      console.log(response.data);
    }catch(error){
      console.log(error);
    }
  };

   const handleorderdelete =async(id)=>{
      try{
      await axios.delete(`http://127.0.0.1:8000/api/delete_order/${id}/`);
      
  
      setadmin(
        admin.filter((item)=>item.id !== id)
      );
      alert('Order Cancelled Successfully your amount will be delivered within 4 days');
      }catch(error){
        console.log(error);
      }
  }
  const handleadmin =()=>{
    use1(`/update_admin/${user.id}/`);
  }
  const handleproduct =()=>{
    use1("/");
  };
  const handlenew =()=>{
    use1("/newproduct")
  }
  const handlecusorder=(id)=>{
    use1(`/ordernow/${id}`)
  }
const [rating, setRating] = useState("");
const addrating = async(productId, rating)=>{
  try{
    const response = await axios.post(
      "http://127.0.0.1:8000/api/add_review",
      {
        product: productId,
        rating: rating,
      }
    );
    alert (`you rated ${rating} stars`);
    fetchproducts();
  }catch(error){
    console.log(error.response?.data);
  }
};

  const [sorted, setsorted]=useState("");
  const sortProducts =[...filteredProducts].sort((a,b)=>{
    switch(sorted){
      case "high":
        return b.price - a.price;
      
      case "low":
        return a.price - b.price;

      case "az":
        return a.name.localeCompare(b.name);

      case "za":
        return b.name.localeCompare(a.name);

      default:
        return 0;
    }
  });
  return (
    <>

    <div  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    backgroundColor: "black",
    height: "80px",
  }}>
      <div style={{
      width: "120px", 
      height: "70px", 
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}> 
        <img src={logo1} alt="MssOrders.com" className='img-fluid'
         style={{
        maxWidth: "100%",
        maxHeight: "100%",
        borderRadius: "25%",
        objectFit: "contain",
      }}/>
     </div>
    <Form.Control type="text" placeholder ="Search by Category"
    value={search}
    onChange={(e)=>setsearch(e.target.value)}
    style={{width:"50%", margin:"20px"}}>  
    </Form.Control>

    <Dropdown >
      <Dropdown.Toggle 
      style={{
      backgroundColor: "transparent",
      border: "none",
      color: "white",
      boxShadow: "none"
    }}>
        Login
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={Adminlogin}>
          Admin Login
        </Dropdown.Item>

        <Dropdown.Item onClick={Customerlogin}>
          Customer Login
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>

 <Dropdown>
  <DropdownToggle
  style={{
      backgroundColor: "transparent",
      border: "none",
      color: "white",
      boxShadow: "none"
    }}>
      Accounts Login
      
    </DropdownToggle>

    <DropdownMenu style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'10px',padding:'10px'}}>
      
    <div style={{color:'Black',width:'400px',fontFamily:'fangsong',borderColor:'navy',display:'flex',flexDirection:'column'}}>
      <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
      <img src="https://th.bing.com/th/id/OIP.Jb3SgJasPSQtNGY5u-zxTgHaHa?w=174&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
          style={{width:'100px',height:'100px',borderRadius:'50%',cursor:'pointer'}} 
          onClick={()=>{
            if(user?.designation ==='admin'){
              handleadmin();
            }else{
              handlecustomerupdate();
            }
          }}
          /> 
          <div style={{display:"flex",flexDirection:'column'}}>
          <span style={{margin:'10px',fontSize:'30px'}}>{user?.name}</span>
          <span style={{margin:'10px',color:'GrayText',}}>E-Mail:  {user?.email}</span>
          <h6 style={{color:'GrayText'}}>Role:{user?.designation}</h6>
          </div>
          </div>  
    <div style={{display:'flex'}}>
      <DropdownItem>
        <p>Logout</p>
        <FaSignOutAlt size={22}color="green"style={{ cursor: "pointer" }}onClick={logout} />
      </DropdownItem>
      <DropdownItem>  
        <p>Delete</p>
        <FaTrashAlt size={22} color="red" style={{ cursor: "pointer" }}
  onClick={() => {
    if (user?.designation === "admin") {
      deleteAdmin(user.id);
    } else {
      deletecus(user);
    }
  }}/>
        </DropdownItem>
        </div>
        </div>
        </DropdownMenu>
      </Dropdown> 
    <div style={{marginLeft:"auto"}}>
  <div style={{backgroundColor:'white',borderRadius:'10px'}}>
    <div style={{
      backgroundColor:'black',
      margin:'2px',
      borderRadius:'10px',
      padding:'3px'
    }}>
      <img src="https://th.bing.com/th/id/OIP.gyWIHFuJu___bbn_CO2OtQHaHa?w=176&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
      onClick={topcart} style={{width:'40px',height:'50px',borderRadius:'25%'}}/>
      </div>
    </div>
    </div>
    </div>
    <div 
     style={{
    backgroundColor: "wheat",
    display: "flex",
    justifyContent: "flex-end",
   
  }}>
      <Dropdown >
        <DropdownToggle 
        style={{
      backgroundColor: "transparent",
      border: "none",
      color: "black",
      boxShadow: "none"
    }}>
      Sort Items
        </DropdownToggle>
      <DropdownMenu>
        <DropdownItem onClick={()=>setsorted("high")}>
          High to Low
        </DropdownItem>

        <DropdownItem onClick={()=>setsorted("low")}>
          Low to High
        </DropdownItem>

        <DropdownItem onClick={()=>setsorted("az")}>
          Display A to Z
        </DropdownItem>

        <DropdownItem onClick={()=>setsorted("za")}>
          Display Z to A
        </DropdownItem>
      </DropdownMenu>  
      </Dropdown>
    </div>  
    <div style={{display:'flex'}}>
    <div style={{width:'250px',padding:'20px',borderRight:'1px solid lightgray',minHeight:'100vh',backgroundColor:'white'}}>
      {user?.designation =='admin' &&(
      <div style={{display:'flex'}}>
        <h4>New Product</h4> 
        <div style={{backgroundColor:'black',width:'40px',height:'40px',borderRadius:'50%',justifyContent:'center'}}>
        <img src="https://static.vecteezy.com/system/resources/previews/014/638/037/original/sharp-curved-arrow-icon-illustration-black-rounded-arrow-direction-pointer-pointing-up-vector.jpg"
        width='30px' style={{margin:'3px',borderRadius:'50%'}} onClick={addnewproduct}/>
        </div>
      </div>
        )}
      <hr />
      <h4>
        Categories
      </h4>
      <hr />
      <Button variant='outline-warning' size='sm'
      style={{marginBottom:'10px'}}
      onClick={()=>setSelectedCategory("")}
      > All</Button>

      {categories.map((cat,index)=>(
        <div key={index}>
          <Button variant='link' onClick={()=>setSelectedCategory(cat)}
            style={{textDecoration:'none'}}>
              {cat}
            </Button>
        </div>
      ))}
    <hr />
    <h4>Price Filter</h4>
    <hr/>
    <Form.Control 
    type='number'
    placeholder='Min Price'
    value={minprice}
    onChange={(e)=>setMinPrice(e.target.value)}
    style={{marginBottom:'10px'}}/>

    <Form.Control
    type='number'
    placeholder='Max Price'
    value={maxprice}
    onChange={(e)=>{setMaxPrice(e.target.value)}}/>
    </div>

<div style={{display:'flex',width:'100%'}}>
<div style={{display:'flex',flexDirection:'column',gap:'20px',flex:'1',padding:'20px'}}>
  {sortProducts.map((p)=>(
     <Card style={{display:'flex',flexDirection:'row',width:'100%',height:'70%',margin:'0 auto',padding:'10px',borderRadius:'15px',backgroundColor:'white',objectFit:'cover'}}
      key={p.id}>

      <Card.Img variant="top" 
      src={`http://127.0.0.1:8000/${p.image}`} style={{height:'100%',width:'250px'}}/>
  
      <Card.Body>

         <Card.Title>
          <strong>{p.description} </strong>
        </Card.Title>
        
      <Card.Title 
      style={{fontFamily:'fantasy',fontSize:'20px',color:'blue',textDecoration:'underline',margin:'10px'}}>
        {p.category}
      </Card.Title>
       
        <Card.Title style={{fontFamily:'cursive',color:'purple'}}>
          {p.name}
        </Card.Title>
        
<div style={{display:'flex',alignItems:'center',gap:'5px'}}>
  {[1,2,3,4,5].map((star)=>(
    <FaStar
      key={star}
      size={25}
      color={star <= Math.round(p.average_rating || 0)
        ? "gold"
        : "lightgray"}
      style={{cursor:'pointer'}}
      onClick={()=>addrating(p.id,star)}
    />
  ))}

  <span>
    {p.average_rating || 0}
  </span>

  <span>
    ({p.review_count || 0} Reviews)
  </span>
</div>
      <CardFooter>
        ${p.price}
      </CardFooter>

<div  style={{display:'flex',}}>
<div>      
        <div>
          <img src="https://static.vecteezy.com/system/resources/previews/051/332/933/large_2x/blue-shopping-cart-icon-on-a-transparent-background-symbolizing-online-shopping-retail-and-e-commerce-ideal-for-websites-and-applications-png.png"
          style={{width:'100px'}}  onClick={()=>handlecart(p.id)}/>
        </div>
      <Button variant='primary' onClick={()=>handlecusorder(p.id)}>Order now</Button>
</div>
{user?.designation === 'admin' &&(
  <>
<div style={{display:'flex',justifyContent:'space-around', margin:'50px'}}>
      <Button variant='primary' type='submit' onClick={()=>{handleupdate(p.id)}}>Update</Button>

      <Button variant='danger'type='submit' onClick={()=>{handledelete(p.id)}}  style={{marginLeft:'10px'}}>Delete</Button>
</div>
</>
)}
 </div>
      </Card.Body>
    </Card>
  ))}
  </div>
  {admin.length > 0 && user?.designation === 'admin' &&(
    <div style={{width: "400px",height: "100vh",overflowY: "auto",backgroundColor: "rgba(138,43,226,0.95)",
    borderRadius: "20px",padding: "20px",margin:'20px'}}>
    <h2 style={{color:'yellowgreen',fontFamily:'math',fontSize:'50px',margin:'20px',textAlign:'center'}}>Orders </h2>
    {admin.map((item)=>(
    <Card key ={item.id} style={{marginBottom:"20px",borderRadius:'20px',backgroundColor:'lightgreen'}}>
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
        <p> Quantity:{item.quantity}</p>
        <p> Status:{item.status}</p>

<Button variant='danger'onClick={()=>handleorderdelete(item.id)}
  style={{ width:'100px'}}
        >Cancel</Button>
      </Card.Body>
    
      </Card>
      
    ))}
   
      </div>
      )}
      
    </div>
  </div>
    </>
  )
}
export default Products