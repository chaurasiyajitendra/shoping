import { FaUserAlt } from 'react-icons/fa'
import { handleLogout, handleProfile } from '../../Auth/services/useAPI'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router';

const Navbar = () => {

    const [user, setuser] = useState("");
    const navigate = useNavigate();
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
    
    

  return (
    <nav className='h-16 w-full bg-white-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-100 shadow-md flex items-center justify-between px-8'>
        <div className='flex items-center flex-1'>
            <p className='text-2xl font-bold text-blue-600'>E-Commerce</p>
        </div>
        
        <div className='flex flex-1 justify-center'>
            <ul className='flex gap-8'>
                <li><Link to={'/'} className='text-gray-700 hover:text-blue-600 font-medium'>Home</Link></li>
                <li><Link to={'/cart'} className='text-gray-700 hover:text-blue-600 font-medium'>Cart</Link></li>
                <li><Link to={'/list'} className='text-gray-700 hover:text-blue-600 font-medium'>Wishlist</Link></li>
            </ul>
        </div>

        <div className='flex flex-1 justify-end items-center gap-4'>
            <div className='flex items-center gap-2'>
                <FaUserAlt className='text-gray-600' size={20} />
                <span className='text-gray-700 font-medium'>Welcome, {user.username || 'Guest'}</span>
            </div>
            <button onClick={()=>{
                handleLogout();
                navigate('/login');
            }} className='bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium'>
                Logout
            </button>
        </div>
    </nav>
  )
}

export default Navbar