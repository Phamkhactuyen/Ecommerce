import { Link } from "react-router-dom";
import { FaTwitter,FaFacebookF,FaInstagram,FaYoutube   } from "react-icons/fa";
export default function Footer(){
    return(
        <div className="mt-4 bg-stone-50">
            <div className="flex">
            <div className="mt-20 ml-10">
                <h2 className="font-bold">SWOO - 1ST NYC TECH ONLINE MARKET</h2>
                <p className="mt-6">HOTLINE 24/7</p>
                <p>(025) 3686 25 16</p>
                <p>257 Thatcher Road St, Brooklyn, Manhattan, NY 10092</p>
                <p>contact@swootechmart.com</p>
                <div className="flex gap-4 mt-10">
                    <Link className="p-2 rounded-full bg-stone-300" to={`/`}><FaTwitter /></Link>
                    <Link className="p-2 rounded-full bg-stone-300" to={`/`}><FaFacebookF /></Link>
                    <Link className="p-2 rounded-full bg-stone-300" to={`/`}><FaInstagram /></Link>
                    <Link className="p-2 rounded-full bg-stone-300" to={`/`}><FaYoutube /></Link>
                </div>
            </div>
            <div className="mt-20 ml-20">
                <h2 className="font-bold">TOP CATEGORIES</h2>
                <div className="flex flex-col mt-6 text-stone-600">
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                </div>
            </div>
            <div className="mt-20 ml-20">
                <h2 className="font-bold">COMPANY</h2>
                <div className="flex flex-col mt-6 text-stone-600">
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                </div>
            </div>
            <div className="mt-20 ml-20">
                <h2 className="font-bold">HELP CENTER</h2>
                <div className="flex flex-col mt-6 text-stone-600">
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                </div>
            </div>
            <div className="mt-20 ml-20">
                <h2 className="font-bold">PARTNER</h2>
                <div className="flex flex-col mt-6 text-stone-600">
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                    <Link to={`/`}>Laptop</Link>
                </div>
            </div>
            </div>
        </div>
    )
}