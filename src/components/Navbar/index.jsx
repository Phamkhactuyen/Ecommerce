import {Link} from 'react-router-dom';
import { FaSearch, FaChevronDown } from "react-icons/fa";
export default function Navbar(){
    return(
    <div className='nav sticky top-0 z-[999] shadow'>
        <div className='flex items-center p-4 bg-stone-50'>
        <div>
            <img className='h-10 w-25' src="/public/channels4_profile.png" alt="Logo"></img>
        </div>
        <div className='ml-5 navbar'>
            <Link to={`/`}>HOMES</Link> 
            <Link to={`/pages`}>PAGES</Link>
            <Link to={`/products`}>PRODUCTS</Link>
            <Link to={`/contact`}>CONTACT</Link>
        </div>
        <div className='flex ml-auto'>
            <div>
                <Link to={`/login`}>LOGIN/</Link>
                <Link to={`/register`}>REGISTER</Link>
            </div>
            <div className='mr-8'>
                <Link className='ml-6' to={`/cart`}>CART</Link>
            </div>
        </div>
        </div>
        <div className='bg-[#0ed60e] flex items-center p-3 text-stone-100 rounded-2xl'>
            <div className='flex items-center flex-1 max-w-2xl p-3 bg-white rounded-full'>
                <input 
                    className='w-full px-4 text-sm text-gray-600 placeholder-gray-400 border-none outline-none' 
                    type="text" 
                    placeholder="Search anything..." 
                />
                <button className='text-gray-800 hover:text-black'>
                    <FaSearch className="text-lg"/>
                </button> 
            </div>
            <div className='ml-auto search'>
                <Link to={`/`}>FREE SHIPPING OVER $199</Link>
                <Link to={`/`}>30 DAYS MONEY BACK</Link>
                <Link to={`/`}>100% SECURE PAYMENT</Link>
            </div>
        </div>

    </div>
    )
}