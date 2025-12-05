import React from 'react';
import Img from '../../../assets/service.png'

const OurService = () => {
  return (
    <div className='bg-[#03373D] md:my-10 md:rounded-2xl'>
      <div className='md:px-20 px-4 md:pb-20 pb-10'>
        <div className='text-white text-center'>
          <h2 className='md:text-4xl text-2xl pt-20 font-bold'>Our Services</h2>
          <p className='pb-10 pt-5 text-gray-300'>Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. From personal packages to <br />business shipments — we deliver on time, every time.</p>
        </div>
        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4'>
          <div className='bg-white cursor-pointer hover:bg-[#CAEB66] hover:text-[#606060] p-5 rounded-2xl'>
            <div className='flex justify-center '>
              <img className='bg-linear-to-t from-cyan-500 to-[#EEEDFC] p-3 rounded-full' src={Img} alt="" />
            </div>
            <h2 className='text-[#03373D] text-center py-3 text-2xl font-bold'>Express  & Standard <br /> Delivery</h2>
            <p className='text-center'>We deliver parcels within 2472 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 46 hours from pick-up to drop-off.</p>
          </div>
          <div className='bg-white cursor-pointer hover:bg-[#CAEB66] hover:text-[#606060] p-5 rounded-2xl'>
            <div className='flex justify-center'>
              <img className='bg-linear-to-t from-cyan-500 to-[#EEEDFC] p-3 rounded-full' src={Img} alt="" />
            </div>
            <h2 className='text-[#03373D] text-center py-3 text-2xl font-bold'>Nationwide Delivery</h2>
            <p className='text-center'>We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.</p>
          </div>
          <div className='bg-white cursor-pointer hover:bg-[#CAEB66] hover:text-[#606060] p-5 rounded-2xl'>
            <div className='flex justify-center'>
              <img className='bg-linear-to-t from-cyan-500 to-[#EEEDFC] p-3 rounded-full' src={Img} alt="" />
            </div>
            <h2 className='text-[#03373D] text-center py-3 text-2xl font-bold'>Fulfillment Solution</h2>
            <p className='text-center'>We also offer customized service with inventory management support, online order processing, packaging, and after sales support.</p>
          </div>
          <div className='bg-white cursor-pointer hover:bg-[#CAEB66] hover:text-[#606060] p-5 rounded-2xl'>
            <div className='flex justify-center'>
              <img className='bg-linear-to-t from-cyan-500 to-[#EEEDFC] p-3 rounded-full' src={Img} alt="" />
            </div>
            <h2 className='text-[#03373D] text-center py-3 text-2xl font-bold'>Cash on Home Delivery</h2>
            <p className='text-center'>100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.</p>
          </div>
          <div className='bg-white cursor-pointer hover:bg-[#CAEB66] hover:text-[#606060] p-5 rounded-2xl'>
            <div className='flex justify-center'>
              <img className='bg-linear-to-t from-cyan-500 to-[#EEEDFC] p-3 rounded-full' src={Img} alt="" />
            </div>
            <h2 className='text-[#03373D] text-center py-3 text-2xl font-bold'>Corporate Service / Contract <br /> In Logistics</h2>
            <p className='text-center'>Customized corporate services which includes warehouse and inventory management support.</p>
          </div>
          <div className='bg-white cursor-pointer hover:bg-[#CAEB66] hover:text-[#606060] p-5 rounded-2xl'>
            <div className='flex justify-center '>
              <img className='bg-linear-to-t from-cyan-500 to-[#EEEDFC] p-3 rounded-full' src={Img} alt="" />
            </div>
            <h2 className='text-[#03373D] text-center py-3 text-2xl font-bold'>Parcel Return</h2>
            <p className='text-center'>Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurService;