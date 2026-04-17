import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

const [form, setForm] = useState({
    email: "",
    password: ""
});

const [error, setError] = useState("");
const navigate = useNavigate();

const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
}

const handleSubmit = async (e) => {
    e.preventDefault();
    try{
        const response = await axios.post("http://localhost:3001/auth/login", form);
        localStorage.setItem("token", response.data.token);
        navigate("/dashboard");
    }catch(err){
        setError("Invalid Credentials");
    }
}

    return (
        <div className="p-6 max-w-sm mx-auto">
            <h2 className="text-xl font-bold mb-4">Login</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="email" onChange={handleChange} placeholder="Email" className="border p-2 w-full" />
                <input name="password" onChange={handleChange} type="password" placeholder="Password" className="border p-2 w-full" />
                {error && <p className="text-red-500">{error}</p>}
                <button type="submit" className="bg-blue-500 text-white p-2 w-full">Login</button>
            </form>
        </div>
    );
};

export default Login;