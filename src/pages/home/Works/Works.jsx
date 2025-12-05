import React from 'react';
import bookingImg from '../../../assets/bookingIcon.png';

const Works = () => {
  return (
    <div className='md:px-20'>
      <h3 className='text-[#03373D] pt-10 text-3xl font-bold'>How it Works</h3>
      <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 md:gap-4 gap-8 py-10 md:px-0 px-4'>
        <div className='bg-white p-5 rounded-2xl'>
          <img src={bookingImg} alt="" />
          <h2 className='text-[#03373D] py-3 text-2xl font-bold'>Booking Pick & Drop</h2>
          <p>From personal packages to business shipments — we deliver on time, every time.</p>
        </div>
        <div className='bg-white p-5 rounded-2xl'>
          <img src={bookingImg} alt="" />
          <h2 className='text-[#03373D] py-3 text-2xl font-bold'>Booking SME & Corporate</h2>
          <p>From personal packages to business shipments — we deliver on time, every time.</p>
        </div>
        <div className='bg-white p-5 rounded-2xl'>
          <img src={bookingImg} alt="" />
          <h2 className='text-[#03373D] py-3 text-2xl font-bold'>Cash On Delivery</h2>
          <p>From personal packages to business shipments — we deliver on time, every time.</p>
        </div>
        <div className='bg-white p-5 rounded-2xl'>
          <img src={bookingImg} alt="" />
          <h2 className='text-[#03373D] py-3 text-2xl font-bold'>Delivery Hub</h2>
          <p>From personal packages to business shipments — we deliver on time, every time.</p>
        </div>
      </div>
    </div>

  );
};

export default Works;