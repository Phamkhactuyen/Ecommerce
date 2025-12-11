import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Navbar from "../../components/Navbar"
import {Link} from "react-router-dom"
export default function Login(){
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
                        <p className="mt-4">Email Address</p>
                        <input className="p-2 mt-2 border-2 rounded-xl w-140 border-stone-300" placeholder="Example@gmail.com"/>
                        <p className="mt-4">Password</p>
                        <input className="p-2 mt-2 border-2 w-140 rounded-xl border-stone-300" placeholder="Enter your password"/><br/>
                        <Link className="text-stone-400" to={`/forgetpassword`}>Forget Password?</Link><br/>
                        <button className="mt-8 p-3 w-40 text-stone-50 rounded-xl bg-[#0ed60e] hover:bg-green-950">LOGIN</button>
                        <p className="mt-2 text-stone-400">NEW USER ?<Link className="text-green-700" to={`/register`}> SIGN UP</Link></p>
                    </div>
                </div>
            <Footer/>
        </div>
    )
}