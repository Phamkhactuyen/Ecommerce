import { useState,useEffect } from "react";
import ProductCard from "../ProductCard";
import { SlArrowRight } from "react-icons/sl";
import { Link } from "react-router-dom";
export default function TopNew(){
    const [products,setProducts]=useState([]);
    useEffect(()=>{
        fetch(`https://dummyjson.com/products?limit=5`)
        .then(res=>res.json())
        .then(data => {
            const newestProducts = data.products
                            .sort((a, b) => new Date(b.meta.createdAt) - new Date(a.meta.createdAt))
                            .slice(0, 5);

            setProducts(newestProducts);
          });
    },[])
    return(
        <div className="mt-1 scale-99 rounded-2xl bg-stone-50">
            <div className="flex items-center justify-between w-full p-4 px-6">
                <h1 className="text-3xl font-bold text-green-600">TOP NEW</h1>
                <Link to={`/topnew`} className="text-green-600 cursor-pointer hover:underline">Xem Tất Cả</Link>
            </div>
            <div className="grid border-t-2 border-green-600 lg:grid-cols-5">   
            {products.map((product)=>(
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        </div>
    )
}