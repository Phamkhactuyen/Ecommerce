import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Navbar from "../../components/Navbar"
import {Link, useNavigate} from "react-router-dom"
import { useAuth } from "../../providers/AuthProvider";
import { useState } from "react";

export default function Login(){
    const { login } = useAuth();  
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const username = formData.get("username");
    const password = formData.get("password");

    if (!username || !password || username.trim() === "") {
      setErrorMessage("Vui lòng nhập Tên người dùng và Mật khẩu.");
      return;
    }

    try {
      const result = await login(username, password);

      if (result.success) {
        navigate("/");
      }else {
        setErrorMessage(result.message || "Đăng nhập thất bại. Vui lòng thử lại.");
      }
    } catch (error) {
      setErrorMessage("Lỗi kết nối mạng. Vui lòng kiểm tra console.");
    }
  };
    return(
        <div>
            <Header/>
            <Navbar/>
                <div className="flex m-8">
                    <div>
                        <img className="p-30 w-3xl" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Mclb0NdAfReSwkqWDtxIh2Oc4vEyPMYzeg&s" alt="Login"/>
                    </div>
                    <div className="">
                        <h2 className="text-3xl font-bold text-green-700">Welcome Back</h2>
                        <h4 className="mt-2 text-stone-400">LOGIN TO CONTINUE</h4>
                        {errorMessage && (
                            <p className="mt-4 font-medium text-red-600">{errorMessage}</p>
                        )}
                        <form onSubmit={handleSubmit}>
                        <p className="mt-4">Username</p>
                        <input type="text" name="username" className="p-2 mt-2 border-2 rounded-xl w-140 border-stone-300" placeholder="Username"/>
                        <p className="mt-4">Password</p>
                        <input type="password" name="password" className="p-2 mt-2 border-2 w-140 rounded-xl border-stone-300" placeholder="Enter your password"/><br/>
                        <Link className="text-stone-400" to={`/forgetpassword`}>Forget Password?</Link><br/>
                        <button type="submit" className="btn mt-8 p-3 w-40 text-stone-50 rounded-xl bg-[#0ed60e] hover:bg-green-950">LOGIN</button>
                        </form>
                        <p className="mt-2 text-stone-400">NEW USER ?<Link className="text-green-700" to={`/register`}> SIGN UP</Link></p>
                    </div>
                </div>
            <Footer/>
        </div>
    )
}