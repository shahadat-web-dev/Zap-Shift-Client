import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import { Link, useLocation, useNavigate } from 'react-router';
import axios from 'axios';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const Register = () => {
  const axiosSecure = useAxiosSecure();


  const { signInGoogle } = useAuth();

  const handleGoogleSignIn = () => {
    signInGoogle()
      .then(result => {
        console.log(result.user);
     

          //  create user in the database
          const userInfo = {
            email : result.user.email,
            displayName: result.user.displayName,
            photoURL: result.user.photoURL,
          }

          axiosSecure.post('/users', userInfo)
          .then(res => {
            console.log('user data has been stored', res.data);
               navigate(location?.state || '/');
          })

      })
      .catch(error => {
        console.log(error);

      })
  }

  const { register, handleSubmit, formState: { errors } } = useForm();
  const { registerUser, updateUserProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate()
  // console.log('in reigster', location);


  const handleRegistration = (data) => {

    // console.log('after register', data.photo[0]);
    const profileImg = data.photo[0];

    registerUser(data.email, data.password)
      .then(result => {
        console.log(result.user);

        // store the image and get the photo url
        const formData = new FormData();
        formData.append('image', profileImg);

        //
        const image_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host}`;

        axios.post(image_API_URL, formData)
          .then(res => {
        const photoURL = res.data.data.url;

          //  create user in the database
          const userInfo = {
            email : data.email,
            displayName: data.name,
            photoURL: photoURL
          }
            axiosSecure.post('/users', userInfo)
            .then(res => {
              if(res.data.insertedId){
                console.log('user created in the database');
                
              }
            })

            // update user profile
            const userProfile = {
              displayName: data.name,
              photoURL: photoURL
            }
            updateUserProfile(userProfile)
              .then(() => {
                // console.log('user profile updated');
                navigate(location.state || '/');


              })
              .catch(error => {
                console.log(error);
              })
          })

      })
      .catch(error => {
        console.log(error);
      })
  }

  return (
    <div className='md:px-0 px-4'>
      <h2 className='md:text-5xl text-3xl py-3 font-bold'>Create an Account</h2>
      <p className='md:py-3 text-sm font-bold'>Register with ZapShift</p>
      <form className='' onSubmit={handleSubmit(handleRegistration)}>
        <fieldset className="fieldset">
          {/* Name fielld */}
          <label className="label font-bold ">Name</label>
          <input type="text" {...register('name', { required: true })} className="input" placeholder="Your Name" />
          {errors.name?.type === 'required' && <p className='text-red-500'>Name is required</p>}

          {/* Photo fielld */}
          <label className="label font-bold ">Photo</label>
          <input type="file" {...register('photo', { required: true })} className="file-input" placeholder="Your Photo" />
          {errors.name?.type === 'required' && <p className='text-red-500'>Photo is required</p>}

          {/* Email fielld */}
          <label className="label font-bold ">Email</label>
          <input type="email" {...register('email', { required: true })} className="input" placeholder="Email" />
          {errors.email?.type === 'required' && <p className='text-red-500'>Email is required</p>}

          {/* Password fielld */}
          <label className="label font-bold ">Password</label>
          <input type="password" {...register('password',
            {
              required: true,
              minLength: 6,
              pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&^#()[\]{}|\\/<>+=~`.,;:'"-_]).{8,}$/,
            })} className="input" placeholder="password" />
          {errors.password?.type === 'required' && <p className='text-red-500'>Password is required.</p>}
          {
            errors.password?.type === 'minLength' && <p className='text-red-500'>Password must be 6 characters or longer</p>
          }
          {
            errors.password?.type === 'pattern' && <p className='text-red-500'>
              Password must have at least one uppercase, at least one lowercase, at least one number, and at least one special characters
            </p>
          }

          <button className="btn md:mb-0 mb-5 bg-[#CAEB66]  md:w-7/12 mt-4">Register</button>
          <div className='flex md:py-3 gap-1 text-sm font-medium'>
            <p>Already have an account?</p>
            <Link state={location.state} className='text-[#8FA748] hover:underline' to='/login'>Login</Link>
          </div>

          {/* Google */}
          <button
            state={location.state}
            onClick={handleGoogleSignIn}
            className="btn md:w-7/12 md:mb-0 mb-5 bg-white text-black border-[#e5e5e5]">
            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
            Login with Google
          </button>

        </fieldset>
      </form>
    </div>
  );
};

export default Register;