import axios from 'axios';
import { useEffect } from 'react';
import useAuth from './useAuth';
import { useNavigate } from 'react-router';

const axiosSecure = axios.create({
  baseURL: 'https://zap-shift-server-eta.vercel.app'
});

const useAxiosSecure = () => {
  const { user , logOut} = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const interceptor = axiosSecure.interceptors.request.use(async (config) => {
      if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearern ${token}`;
      }
      return config;
    });

    // respons interceptor
    const resInterceptor = axiosSecure.interceptors.response.use((respons) => {
      return respons
    }, (error) => {
      // console.log(error);

     const statusCode = error.status;
     if(statusCode === 401 || statusCode === 403){
      logOut()
      .then(() => {
         navigate('/login')
      })
     }

      return Promise.reject(error)
    })

    // cleanup – remove interceptor
    return () => {
      axiosSecure.interceptors.request.eject(interceptor);
      axiosSecure.interceptors.response.eject(resInterceptor);
    };

  }, [user, logOut, navigate]);

  return axiosSecure;
};

export default useAxiosSecure;
