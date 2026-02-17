import React from "react";
import "./index.scss";

type NavbarProps = {
company: string;
isLoggedIn: boolean;
setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
};

const Navbar = ({ company, isLoggedIn, setIsLoggedIn }: NavbarProps) => {
return (
<nav>
    <ul
    className="navbar-list"
    style={{
        listStyle: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 40px",
        borderRadius: "10px",
        border: "1px solid #d1d5db",
        backgroundColor: "#f8f9fa",
        color: "#1e40af",
        fontFamily: "Arial, sans-serif",
    }}
    >
    <li>
        <a
        href="/"
        style={{
            color: "#1e40af",
            textDecoration: "none",
            fontWeight: "bold",
        }}
        >
        {company}
        </a>
    </li>
    <li><a href="/">Home</a></li>
    <li><a href="/">About</a></li>
    <li><a href="/">Contact</a></li>
    <li>
        <button
        onClick={() => setIsLoggedIn(!isLoggedIn)}
        style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: isLoggedIn ? "#dc2626" : "#1e40af",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.3s",
        }}
        >
        {isLoggedIn ? "Logout" : "Login"}
        </button>
    </li>
    </ul>
</nav>
);
};

export default Navbar;