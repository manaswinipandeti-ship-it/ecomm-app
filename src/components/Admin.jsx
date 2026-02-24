import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Admin() {
  const navigate = useNavigate();

  useEffect(() => {
    const username = localStorage.getItem("username");

    // 🔐 PROTECT ADMIN PAGE
    if (username !== "admin") {
      alert("Access Denied! Admins only.");
      navigate("/");
    }
  }, []);

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  return (
    <>
      <Header />
      <div style={{ padding: "40px" }}>
        <h2>Admin Dashboard</h2>

        <h3>Registered Users</h3>
        <pre>{JSON.stringify(users, null, 2)}</pre>

        <h3>Cart Data</h3>
        <pre>{JSON.stringify(cart, null, 2)}</pre>
      </div>
      <Footer />
    </>
  );
}

export default Admin;
