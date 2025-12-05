import React from 'react';
import Logo from '../components/Logo/Logo'
import { Outlet } from 'react-router';
import authImg from '../assets/authImage.png'

const AuthLayout = () => {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='md:flex'>
      <Logo></Logo>
        <div className='flex-1 md:py-51'>
          <Outlet></Outlet>
        </div>
        <div className='flex-1 bg-[#FAFDF0] py-36 
         md:py-62'>
          <img src={authImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;