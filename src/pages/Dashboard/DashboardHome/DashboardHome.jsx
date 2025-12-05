import React from 'react';
import useRole from '../../../hooks/useRole';
import Forbidden from '../../../components/Forbidden/Forbidden';
import AdminDashboardHome from './AdminDashboardHome';
import RiderDashboardHome from './RiderDashboardHome';
import UserDashboardHome from './UserDashboardHome';

const DashboardHome = () => {
  const {role, roleLoading} = useRole();
  if(roleLoading){
    return <Forbidden></Forbidden>
  }
  if(role === 'admin'){
    return <AdminDashboardHome></AdminDashboardHome>
  }
  else if(role === 'rider'){
    return <RiderDashboardHome></RiderDashboardHome>
  }
  else{
    return <UserDashboardHome></UserDashboardHome>
  }
};

export default DashboardHome;