import React from 'react'
import{ BrowserRouter, Routes, Route} from 'react-router-dom'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Registration_Ad from './assets/Registration_Ad'
import Registration_Cus from './assets/Registration_Cus'
import Admin_login from './assets/Admin_login'
import Products from './assets/Products'
import Customer_login from './assets/Customer_login'
import Updateproducts from './assets/Updateproducts'
import Cart from './Cart'
import Newproduct from './assets/Newproduct'
import Order from './assets/Order'
import Customer_orders from './assets/Customer_orders'
import Update_customer from './assets/update_customer'
import Update_Admin from './Update_Admin'
import Customer_edit from './assets/Customer_edit'
import logo1 from "./assets/logo1.png";

const App = () => {
  return (
    <>
    {
     <BrowserRouter>
      <Routes>
        <Route path='/registration_Ad' element={<Registration_Ad/>}/>
        <Route path='/registration_Cus' element={<Registration_Cus/>}/>
        <Route path='/admin_login' element={<Admin_login/>}/>
        <Route path='/customer_login' element={<Customer_login/>}/>
        <Route path='/' element={<Products/>}/>
        <Route path='/updateproducts/:id' element={<Updateproducts/>}/>
        <Route path='/newproduct' element={<Newproduct/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/ordernow/:id' element={<Order/>}/>
        <Route path='/customer_edit/:id' element={<Customer_edit/>}/>
        <Route path='/customer_orders/:id' element={<Customer_orders/>}/>
        <Route path='/update_customer/:id' element={<Update_customer/>}/>
        <Route path='/update_admin/:id' element={<Update_Admin/>}/>
      </Routes>
     </BrowserRouter> 
    }
    </>
  )
}

export default App