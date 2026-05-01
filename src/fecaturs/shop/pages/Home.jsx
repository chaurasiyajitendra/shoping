import Category from "../components/Category"
import Navbar from "../components/Navbar"
import ShowProducts from "../components/ShowProducts"

const Home = () => {
  return (
    <div className="min-h-screen h-full w-full relative">
        <Navbar />
        <div className=" flex gap-4">
            <Category />
            <div className="py-8 px-4">
                <ShowProducts />
            </div>
        </div>
    </div>
  )
}

export default Home