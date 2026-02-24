import { Link, useNavigate } from "react-router-dom"
import img1 from "../images/img1.jpg"
import img2 from "../images/img2.jpg"
import img3 from "../images/img3.jpg"
import Footer from "./Footer"
import Header from "./Header"
function Product(){
    const navigate = useNavigate();
    const handleAddToCart = () => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");

        if(isLoggedIn=="true"){
            navigate("/cart");
        }else{
            alert("Please login first!");
            navigate("/login");
        }
    }
    return(
        <>
        <Header/>
            <div className="products">
                <div className="product">
                    <img src={img1} alt="product1"/>
                    <h3>Asus Vivobook</h3>
                    <p>30,000</p>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>
                <div className="product">
                    <img src={img2} alt="product2"/>
                    <h3>Apple earbuds</h3>
                    <p>6000</p>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>
                <div className="product">
                    <img src={img3} alt="product3"/>
                    <h3>POCO m7 pro</h3>
                    <p>20,000</p>
                    <button onClick={handleAddToCart}>Add to cart</button>
                </div>
            </div>
        <Footer/>
        </>
    )
}
export default Product