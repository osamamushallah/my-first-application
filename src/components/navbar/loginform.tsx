import React from "react";

type LoginFormProps = {
setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
setEmail: React.Dispatch<React.SetStateAction<string>>;
setPassword: React.Dispatch<React.SetStateAction<string>>;
};

const LoginForm = ({ setIsLoggedIn, setEmail, setPassword }: LoginFormProps) => {
const [localEmail, setLocalEmail] = React.useState("");
const [localPassword, setLocalPassword] = React.useState("");

const handleSubmit = (e: React.FormEvent) => {
e.preventDefault();
if (localEmail && localPassword) {
    setEmail(localEmail);
    setPassword(localPassword);
    setIsLoggedIn(true);
} else {
    alert("Please fill in all fields!");
}
};

return (
<form
    onSubmit={handleSubmit}
    style={{
    maxWidth: "400px",
    margin: "50px auto",
    padding: "30px",
    border: "1px solid #d1d5db",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    backgroundColor: "#ffffff",
    fontFamily: "Arial",
    }}
>
    <label
    style={{
        color: "#1e40af",
        fontSize: "24px",
        fontWeight: "bold",
        marginBottom: "20px",
        display: "block",
    }}
    >
    Login Form
    </label>

    <div style={{ marginBottom: "20px" }}>
    <label htmlFor="email" style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#374151" }}>
        Email:
    </label>
    <input
        type="email"
        id="email"
        value={localEmail}
        onChange={(e) => setLocalEmail(e.target.value)}
        style={{
        width: "100%",
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #3b82f6",
        fontSize: "14px",
        }}
    />
    </div>

    <div style={{ marginBottom: "20px" }}>
    <label htmlFor="password" style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#374151" }}>
        Password:
    </label>
    <input
        type="password"
        id="password"
        value={localPassword}
        onChange={(e) => setLocalPassword(e.target.value)}
        style={{
        width: "100%",
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #3b82f6",
        fontSize: "14px",
        }}
    />
    </div>

    <button
    type="submit"
    style={{
        width: "100%",
        padding: "12px",
        backgroundColor: "#1e40af",
        color: "white",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        fontWeight: "bold",
        cursor: "pointer",
    }}
    >
    Login
    </button>
</form>
);
};

export default LoginForm;