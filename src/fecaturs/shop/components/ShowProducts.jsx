import {  useEffect, useState } from "react"
import { getproductsByCategory,getAllProducts } from "../services/useShopeAPI";
import { useNavigate, useParams } from "react-router";
import { handleCart, handleProfile } from "../../Auth/services/useAPI";
import { toast, ToastContainer } from "react-toastify";


const ShowProducts = () => {

    const {category} = useParams()
    const navigate = useNavigate()
   

    const [products, setProducts] = useState([]);
    const [user, setuser] = useState("");

    useEffect(() => {
        const token = localStorage.getItem('token');
        async function fetchProfile() {
            try {
                const profileData = await handleProfile(token);
                setuser(profileData);
                
            } catch (err) {
                console.log(err);
            }
        }
        if (token) {
            fetchProfile();
        }

    }, [])


    useEffect(() => {
        async function fetchProductsByCategory(category) {
            try {
                const products = await getproductsByCategory(category);
                setProducts(products.products);
            } catch (error) {
                console.log(error);
            }
        };

        const fetchAllProducts = async () => {
            try {
                const products = await getAllProducts();
                setProducts(products.products);
            } catch (error) {
                console.log(error);
            }
        };

        if (category) {
            fetchProductsByCategory(category);
        } else {
            fetchAllProducts();         
        }
    }, [category])
    

    function handleClick(id) {
        navigate(`/product/${id}`)
    }

    async function handleAddToCart(userId,product)
    { 
      try {
        const res = await handleCart(userId,product);
        if(res)
        {
          toast.success(`${product.name} add to cart `)
        }
      } catch (error) {
        console.log(error);
        
      }
    }
    
  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product.id} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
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
            <button onClick={
              ()=>{handleAddToCart(
                user.id,
                {
                  id:product.id,
                  name:product.title,
                  price:product.price,
                  quantity:1
                }
                )}
            } className="w-full cursor-pointer mt-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 font-medium transition-colors duration-200">
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
    </>
  )
}

export default ShowProducts