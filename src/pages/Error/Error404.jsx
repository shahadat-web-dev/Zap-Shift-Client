import React from 'react';
import errorImg from '../../assets/404.png'
import { Link } from 'react-router';

const Error404 = () => {
  return (
    <div className='md:py-20 bg-white rounded-2xl md:mb-20'>
      <div className='text-center'>
       <div className='flex justify-center'>
         <img src={errorImg} alt="" />
       </div>
        <h2 className='md:py-5 text-4xl font-bold'>Error 404</h2>
        <Link to='/' className='btn bg-[#CAEB66] font-bold rounded-xl'>Go Home</Link>
      </div>
    </div>
  );
};

export default Error404;