import { useEffect, useState } from "react";
import { useParams } from "react-router"
import { addToWishList, getSingleProducts } from "../services/useShopeAPI";
import Navbar from "./Navbar";
import Category from "./Category";
import { handleCart, handleProfile } from "../../Auth/services/useAPI";
import { toast } from "react-toastify";
import { FcLikePlaceholder } from "react-icons/fc";


const SingleProduct = () => {
    const {id} = useParams();
    const [product, setProduct] = useState(null)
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
        window.scrollTo(0, 0);
        async function getProduct(id) {
            try {
                const res = await getSingleProducts(id);
                setProduct(res)   
            } catch (error) {
                console.log(error);
            }
        }
        getProduct(id);
    }, [id])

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

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="flex">
                    <Category />
                    <div className="flex-1 py-8 px-4">
                        <div className="text-center">Loading...</div>
                    </div>
                </div>
            </div>
        );
    }

  return (
    <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex">
            <Category />
            <div className="flex-1 py-8 px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-lg shadow-sm p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Product Images */}
                            <div>
                                <img 
                                    src={product.thumbnail} 
                                    alt={product.title} 
                                    className="w-full h-96 object-cover rounded-lg mb-4"
                                />
                                {product.images && product.images.length > 1 && (
                                    <div className="grid grid-cols-4 gap-2">
                                        {product.images.slice(1).map((image, index) => (
                                            <img 
                                                key={index}
                                                src={image} 
                                                alt={`${product.title} ${index + 2}`}
                                                className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-80"
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Product Details */}
                            <div className="space-y-6">
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.title}</h1>
                                    <p className="text-lg text-gray-600 mb-4">{product.brand}</p>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-yellow-400 text-xl">★</span>
                                            <span className="text-gray-700 font-medium">{product.rating}</span>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            product.availabilityStatus === 'In Stock' 
                                                ? 'bg-green-100 text-green-800' 
                                                : 'bg-red-100 text-red-800'
                                        }`}>
                                            {product.availabilityStatus}
                                        </span>
                                        <span>
                                            <FcLikePlaceholder onClick={()=>{toast.success("product add in whitelist"),addToWishList(product)}} className="text-2xl cursor-pointer active:scale-125 text-red-700  transition-all duration-100" />
                                        </span>
                                    </div>
                                </div>

                                <div className="border-t pt-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <span className="text-3xl font-bold text-blue-600">${product.price}</span>
                                        {product.discountPercentage > 0 && (
                                            <div className="flex flex-col">
                                                <span className="text-sm text-gray-500 line-through">
                                                    ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                                                </span>
                                                <span className="text-green-600 font-medium">
                                                    -{product.discountPercentage}% off
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-gray-700 mb-6">{product.description}</p>
                                </div>

                                <div className="border-t pt-6 space-y-4">
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="font-medium text-gray-600">Category:</span>
                                            <span className="ml-2 text-gray-800 capitalize">{product.category}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Stock:</span>
                                            <span className="ml-2 text-gray-800">{product.stock}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">SKU:</span>
                                            <span className="ml-2 text-gray-800">{product.sku}</span>
                                        </div>
                                        <div>
                                            <span className="font-medium text-gray-600">Weight:</span>
                                            <span className="ml-2 text-gray-800">{product.weight}g</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t pt-6">
                                    <button onClick={()=>{
                                        handleAddToCart(
                                            user.id,
                                            {
                                                id:product.id,
                                                name:product.title,
                                                price:product.price,
                                                quantity:1
                                        })
                                    }} className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 font-medium text-lg transition-colors duration-200">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Additional Information */}
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 p-6 rounded-lg">
                                <h3 className="font-semibold text-gray-800 mb-2">Shipping Information</h3>
                                <p className="text-gray-600">{product.shippingInformation}</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-lg">
                                <h3 className="font-semibold text-gray-800 mb-2">Return Policy</h3>
                                <p className="text-gray-600">{product.returnPolicy}</p>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-lg">
                                <h3 className="font-semibold text-gray-800 mb-2">Warranty</h3>
                                <p className="text-gray-600">{product.warrantyInformation}</p>
                            </div>
                        </div>

                        {/* Reviews Section */}
                        {product.reviews && product.reviews.length > 0 && (
                            <div className="mt-12">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
                                <div className="space-y-4">
                                    {product.reviews.map((review, index) => (
                                        <div key={index} className="bg-gray-50 p-6 rounded-lg">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="font-medium text-gray-800">{review.reviewerName}</span>
                                                <div className="flex items-center gap-1">
                                                    <span className="text-yellow-400">★</span>
                                                    <span className="text-sm text-gray-600">{review.rating}</span>
                                                </div>
                                            </div>
                                            <p className="text-gray-700">{review.comment}</p>
                                            <p className="text-sm text-gray-500 mt-2">
                                                {new Date(review.date).toLocaleDateString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SingleProduct