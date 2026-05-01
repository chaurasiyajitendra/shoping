import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router";
import Category from "./Category";
import Navbar from "./Navbar";
import { RiDislikeLine } from "react-icons/ri";

const WishList = () => {

    const navigate = useNavigate()
    const [products, setproducts] = useState([]);
    useEffect(() => {
        const data = localStorage.getItem('wishList');
        setproducts(JSON.parse(data));
    }, [])
    

    function handleClick(id) {
        navigate(`/product/${id}`)
    }

    function handleDislike(id){
        const data = JSON.parse(localStorage.getItem('wishList'))
        const dislike = data?.map((itme)=> itme.id === id ? {...itme,quantity:itme.quantity = 0} :  itme)
        .filter((itme)=> itme.quantity > 0);
        localStorage.setItem("wishList",JSON.stringify(dislike));
        window.location.reload();
    }
    
    if(products.length === 0){
    return (
        <div className="flex gap-4 flex-col justify-center items-center h-[80vh] text-xl font-semibold">
            Your Wishlist is Empty ❤️
            <Link to='/' className="block bg-blue-500 text-white px-4 py-1.5 rounded-2xl">Go add some products</Link>
        </div>
    )
}

    return (
    <>
    <div>
        <Navbar />
        <div className=" flex items-start">
            <Category />
            <div className="px-4 py-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            { products.map((product) => (
                <div key={product.id} className="bg-white border relative border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
                <RiDislikeLine onClick={()=>{handleDislike(product.id)}} className=" z-10 absolute right-5 top-2 text-xl" />
                <div className="p-4 cursor-pointer hover:scale-105 transition-all duration-100 ">
                    <img 
                    onClick={()=>{handleClick(product.id)}}
                    src={product.thumbnail} 
                    alt={product.title} 
                    className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    <h3 onClick={()=>{handleClick(product.id)}} className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{product.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                    <div onClick={()=>{handleClick(product.id)}} className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-blue-600">${product.price}</span>
                        {product.discountPercentage > 0 && (
                        <span className="text-sm text-green-600 font-medium">
                            -{product.discountPercentage}%
                        </span>
                        )}
                    </div>
                    <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm text-gray-600">{product.rating}</span>
                    </div>
                    </div>
                    <div onClick={()=>{handleClick(product.id)}} className="flex items-center justify-between">
                    <span className={`text-sm font-medium ${product.availabilityStatus === 'In Stock' ? 'text-green-600' : 'text-red-600'}`}>
                        {product.availabilityStatus}
                    </span>
                    <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>

    </div>
    </>
  )
}

export default WishList