import React from 'react';
import { Outlet } from 'react-router';
import Footer from '../pages/shared/footer/Footer';
import Navbar from '../pages/shared/Navbar/Navbar';

const RootLayout = () => {
  return (
    <div className='bg-[#EAECED]'>
      <div className='max-w-7xl mx-auto'>
        <div className='md:pt-5'>
          <Navbar />
        </div>
        <Outlet />
      </div>
      <div className='container md:pb-10 mx-auto'>
        <Footer />
      </div>
    </div>
  );
};

export default RootLayout;