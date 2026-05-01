import axios from "axios";

export const getcategories = async () =>{
    try {
        const res = await axios.get("https://dummyjson.com/products/category-list");
        return res.data;
    } catch (error) {
        throw(error.response.data.message);
    }
}

export const getproductsByCategory = async (category) =>{
    try {
        const res = await axios.get(`https://dummyjson.com/products/category/${category}`);
        return res.data
    } catch (error) {
        throw(error.response.data.message);
    }
}

export const getAllProducts = async () =>{
    try{
        const res = await axios.get('https://dummyjson.com/products')
        return res.data
    }catch (error) {
        throw(error.response.data.message);
    }
}

export const getSingleProducts = async (id) =>{
    try{
        const res = await axios.get(`https://dummyjson.com/products/${id}`)
        return res.data
    }catch (error) {
        throw(error.response.data.message);
    }
}

export const addToWishList = (product) => {

    const existingWishList = JSON.parse(localStorage.getItem("wishList")) || [];


    const alreadyExists = existingWishList.find(
        (item) => item.id === product.id
    );

    let updatedWishList;

    if (alreadyExists) {
        updatedWishList = existingWishList.map((item) =>
            item.id === product.id
                ? { ...item, quantity: (item.quantity || 1) + 1 }
                : item
        );
    } else {
        updatedWishList = [...existingWishList, { ...product, quantity: 1 }];
    }

    localStorage.setItem("wishList", JSON.stringify(updatedWishList));

    return updatedWishList;
};

