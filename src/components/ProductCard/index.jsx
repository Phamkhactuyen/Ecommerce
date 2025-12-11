import React from 'react';
import { Link } from 'react-router-dom';
export default function ProductCard({ product }){
    return(
        <div>
            <Link className="" to={`/details/${product.id}`}>
                <div className="p-8 transition cursor-pointer hover:border hover:border-[#0ed60e] hover:shadow-sm m-2">
                    <img src={product.thumbnail} alt={product.title} />
                    <h2 className="text-2xl font-bold text-black line-clamp-1">{product.title}</h2>
                    <p className="text-2xl text-red-500">${product.price}</p>
                </div>
            </Link>
        </div>
    )
}