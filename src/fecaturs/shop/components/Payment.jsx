import { useEffect, useState } from "react";
import { handleProfile } from "../../Auth/services/useAPI";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const Payment = () => {

    const [user, setuser] = useState("");
    const [subt, setsubt] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
      const data = localStorage.getItem("subT")
      setsubt(data)

      const token = localStorage.getItem("token")
      async function getMe() {
        const res = await handleProfile(token)
        setuser(res)
      }
      getMe();

    }, [])
    
    
    
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">

      {/* HEADING */}
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT SIDE - FORM */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg shadow-sm p-6">

          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Billing Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Full Name"
              value={user.firstName + " " + user.lastName}
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={user.email}
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={user.phone}
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="City"
              value={user.address?.city}
              className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Address"
              value={user.address?.address + " " + user.address?.city + " "+  user.address?.postalCode}
              className="md:col-span-2 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4">
            Payment Method
          </h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 border p-3 rounded-md cursor-pointer hover:bg-gray-50">
              <input type="radio" name="payment" />
              <span>Cash on Delivery</span>
            </label>
          </div>
        </div>

        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 h-fit">

          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Order Summary
          </h2>

          <div className="space-y-3 text-gray-600">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-blue-600 font-medium">${subt}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>$10</span>
            </div>

            <div className="flex justify-between">
              <span>Tax</span>
              <span>${(subt * 0.1).toFixed(2)}</span>
            </div>

          </div>

          <div className="border-t mt-4 pt-4 flex justify-between text-lg font-semibold text-gray-800">
            <span>Total</span>
            <span className="text-blue-600"> ${(Number(subt) + Number(subt) * 0.1 + 5).toFixed(2)}</span>
          </div>

          <button onClick={()=>{
            localStorage.removeItem('cart')
            toast.success(`Your order place`);
            navigate("/")
          }} className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-medium transition-colors">
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
};

export default Payment;