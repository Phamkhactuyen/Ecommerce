import Header from "../../components/Header"
import Footer from "../../components/Footer"
import Navbar from "../../components/Navbar"
import {Link} from "react-router-dom"
export default function Register(){
    return(
        <div>
            <Header/>
            <Navbar/>
                <div className="flex m-8">
                    <div>
                        <img className="p-30 w-3xl" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Mclb0NdAfReSwkqWDtxIh2Oc4vEyPMYzeg&s" alt="Login"/>
                    </div>
                    <div className="">
                        <h2 className="text-3xl font-bold text-green-700">Register</h2>
                        <h4 className="mt-2 text-stone-400">JOIN TO US</h4>
                        <p className="mt-4">Your name</p>
                        <input className="p-2 mt-2 border-2 rounded-xl w-140 border-stone-300" placeholder="Your Name"/>
                        <p className="mt-4">Email Address</p>
                        <input className="p-2 mt-2 border-2 rounded-xl w-140 border-stone-300" placeholder="Example@gmail.com"/>
                        <p className="mt-4">Password</p>
                        <input className="p-2 mt-2 border-2 w-140 rounded-xl border-stone-300" placeholder="Enter your password"/><br/>
                        <p className="mt-4">Confirm Password</p>
                        <input className="p-2 mt-2 border-2 w-140 rounded-xl border-stone-300" placeholder="Confirm your password"/><br/>
                        <button className="mt-8 p-3 w-40 text-stone-50 rounded-xl bg-[#0ed60e] hover:bg-green-950">REGISTER</button>
                        <p className="mt-2 text-stone-400">ALREADY USER ?<Link className="text-green-700" to={`/register`}> LOGIN</Link></p>
                    </div>
                </div>
            <Footer/>
        </div>
    )
}