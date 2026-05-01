import { useEffect, useState } from "react";
import { Link } from "react-router";
import Payment from "../components/Payment";

const Cart = () => {

    const [cart, setCart] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem("cart");
        setCart(storedCart ? JSON.parse(storedCart) : []);
    }, []);

    const removeItem = (id) => {
        const updatedProducts = cart[0].products.filter(
            (item) => item.id !== id
        );

        const newCart = [{ ...cart[0], products: updatedProducts }];

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    };

    const increaseQty = (id) => {
        const updatedProducts = cart[0].products.map((item) =>
            item.id === id
                ? { ...item, quantity: item.quantity + 1 }
                : item
        );

        const newCart = [{ ...cart[0], products: updatedProducts }];

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    };

    const decreaseQty = (id) => {
        const updatedProducts = cart[0].products
            .map((item) =>
                item.id === id
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
            .filter((item) => item.quantity > 0);

        const newCart = [{ ...cart[0], products: updatedProducts }];

        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    };

    const total =
        cart[0]?.products?.reduce(
            (acc, item) => acc + (item.price || 0) * item.quantity,
            0
        ).toFixed(2) || 0;

    if (!cart.length || !cart[0]?.products?.length) {
        return (
            <div className="min-h-screen flex flex-col gap-4.5 items-center justify-center text-xl text-gray-600">
                🛒 Cart is Empty
                <Link to='/' className=" block bg-blue-400 px-4 py-1.5 rounded-2xl text-white">Go to Buy now</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen px-8 py-6 bg-gray-50">
            
            <h1 className="font-bold text-4xl mb-6 text-gray-800">Cart</h1>

            <div className="space-y-4">
                {cart[0].products.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-5 flex justify-between items-center"
                    >
                        {/* LEFT */}
                        <div>
                            <h2 className="text-lg font-semibold text-gray-800 mb-1">
                                {item.name || item.title}
                            </h2>
                            <p className="text-blue-600 font-bold text-lg">
                                ${item.price || 0}
                            </p>
                        </div>

                        {/* RIGHT */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => decreaseQty(item.id)}
                                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-md text-lg"
                            >
                                -
                            </button>

                            <span className="font-medium text-gray-800">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => increaseQty(item.id)}
                                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-md text-lg"
                            >
                                +
                            </button>

                            <button
                                onClick={() => removeItem(item.id)}
                                className="px-4 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md text-sm"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* TOTAL */}
            <div className="mt-10 flex justify-between items-center border-t border-gray-200 pt-6">
                <h2 className="text-2xl font-bold text-gray-800">
                   Sub Total: <span className="text-blue-600">${total}</span>
                </h2>

                <Link onClick={()=>{
                    localStorage.setItem("subT",total)
                }} to='/pay' className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200">
                    Checkout
                </Link>
            </div>
        </div>
    );
};

export default Cart;