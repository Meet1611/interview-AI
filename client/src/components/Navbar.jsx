import React from 'react'
import White_Logo from '../assets/white_logo.png'
import { IoSunnyOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContexts';
import Avatar from './Avatar';

const Navbar = ({ userData }) => {
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  return (
    <div>
      <nav className='bg-[#f7fafc] max-w-7xl mx-auto flex items-center justify-between'>
        <div className=''>
          <img src={White_Logo} alt="" className='w-40 cursor-pointer' onClick={() => navigate('/')} />
        </div>
        <div className='flex gap-2'>
          {!isAuthenticated() ?
            <button className='bg-[#E8EDF2] px-6 py-3 text-black font-inter font-bold text-base rounded-xl' onClick={() => navigate('/auth')} >Login</button>

            :
            <Avatar userData={userData} />
          }
          
          <button className='bg-[#E8EDF2] px-4 py-3 text-black font-inter font-bold text-xl rounded-xl'>
            <IoSunnyOutline />
          </button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar