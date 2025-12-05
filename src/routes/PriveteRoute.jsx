import React from 'react';
import useAuth from '../hooks/useAuth';
import { Navigate, useLocation } from 'react-router';
import motorBike from '../assets/motorbike.png'

const PriveteRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  // console.log('location',location);
  

  if (loading) {
    return  <div className="min-h-screen text-4xl font-bold tracking-wider gap-5 flex justify-center items-center opacity-50 ">
          L <img src={motorBike} alt="" className="w-20 animate-spin" />O A D I N G
        </div>
  }

  if (!user) {
    return <Navigate state={location.pathname} to='/login'></Navigate>
  }

  return children

};

export default PriveteRoute;