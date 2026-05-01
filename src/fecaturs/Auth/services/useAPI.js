import axios from "axios";


export const handleLogin = async (username , password) =>{
    try{

        const res = await axios.post("https://dummyjson.com/auth/login",{
            username,
            password,
            expiresInMins: 60 * 60 , // optional
        })

        localStorage.setItem("token" , res.data.accessToken);

        return res.data;
    }catch(err){
        throw(err.response.data.message);
        
    }
}

export const handleProfile = async (token) =>{
    try{
        const res = await axios.get("https://dummyjson.com/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return res.data;
    } catch (err) {
        throw(err.response.data.message);
    }

}

export const handleLogout = async()=>{
    try {
        localStorage.clear();
    }catch (err) {
        throw(err.response.data.message);
    }
}

export const handleCart = async (id, product) => {
    try {
        const res = await axios.post("https://dummyjson.com/carts/add", {
            userId: id,
            products: [product]
        });

        const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

        let updatedCart;

        if (existingCart.length > 0) {
            // Take first cart (single cart system)
            const cart = existingCart[0];

            // Check if product already exists
            const existingProductIndex = cart.products.findIndex(
                (item) => item.id === product.id
            );

            if (existingProductIndex !== -1) {
                // If product exists → increase quantity
                cart.products[existingProductIndex].quantity += product.quantity || 1;
            } else {
                // If new product → push into products array
                cart.products.push(product);
            }

            updatedCart = [cart];

        } else {
            updatedCart = [res.data];
        }

        localStorage.setItem("cart", JSON.stringify(updatedCart));

        return res.data;

    } catch (err) {
        throw err.response?.data?.message || "Something went wrong";
    }
};

export const getCartByUser = async (userId) => {
    try {
        const res = await axios.get(`https://dummyjson.com/carts/user/${userId}`);
        return res.data;
    } catch (err) {
        throw(err.response.data.message);
    }
}