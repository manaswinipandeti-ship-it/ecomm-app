import { HashRouter, Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import "./components/styles.css"
import Login from "./components/Login"
import Cart from "./components/Cart"
import Logout from "./components/Logout"
import Products1 from "./components/Products1"
import Signup from "./components/SignUp"
import Admin from "./components/Admin"


function App(){
  return(
    <>
    <HashRouter>
    <Routes>

      <Route path="/" element={<Home/>}/>
      {/*<Route path="/product" element={<Product/>}/>*/}
      <Route path="/login" element={<Login/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/logout" element={<Logout/>}/>
      <Route path="/product" element={<Products1/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/admin" element={<Admin/>}/>
    </Routes>
    </HashRouter>
    </>
  )
}
export default App
