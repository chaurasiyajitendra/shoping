import {  useEffect, useState } from "react"
import { Link } from "react-router";
import { getcategories } from "../services/useShopeAPI";

const Category = () => {

    const [categories, setcategories] = useState([]);


    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const categorys = await getcategories(); // ✅ await lagao
                setcategories(categorys);
            } catch (error) {
                console.log(error);
            }
        };

        fetchCategories();
    }, []);
    
  return (
    <div className="w-64 min-h-screen bg-white border-r border-gray-200 px-6 py-8 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Categories</h2>
        <div className="space-y-2">
            {
                categories.map((category, key) => (
                    <Link to={`/products/${category}`} key={key} className="block px-4 py-3 text-gray-700 font-medium rounded-md hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200 capitalize border-l-4 border-transparent hover:border-blue-600">
                        {category}
                    </Link>
                ))
            }
        </div>
    </div>
  )
}

export default Category