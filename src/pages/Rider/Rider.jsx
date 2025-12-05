import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import rider from '../../assets/rider.png'

const Rider = () => {
  const { register,
    handleSubmit,
    control,
    formState: { errors } } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map(c => c.region);
  const regions = [...new Set(regionsDuplicate)];

  const districtsByRegion = region => {
    const regionDistricts = serviceCenters.filter(c => c.region === region);
    const districts = regionDistricts.map(d => d.district);
    return districts;
  }

  // console.log(regions);
  const riderRegion = useWatch({ control, name: 'region' });

  const handleRiderApplication = data => {
    console.log(data);
    axiosSecure.post('/riders', data)
      .then(res => {
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your  application has been submitted.  We will reach to you  in 145 days",
            showConfirmButton: false,
            timer: 2000
          });
        }
      })

  }

  return (
    <div className=' mb-20 bg-white p-10 rounded-2xl'>
      <h2 className='text-4xl font-bold'>Be a Rider</h2>
      <p></p>

      <form className='mt-12 p-4 text-black' onSubmit={handleSubmit(handleRiderApplication)}>


        {/* two column */}
        <h4 className="text-3xl pb-10 font-semibold">Tell us about yourself</h4>

        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-20'>

          <div className='md:gap-12'>


            {/* sender Details */}
            <fieldset className="fieldset">

              {/* sender name */}
              <label className="label font-bold text-sm">Rider Name</label>
              <input type="text" {...register('name')}
                defaultValue={user?.displayName}
                className="input w-full" placeholder="Name" />
              {errors.senderName && (
                <p className="text-red-500 text-sm">{errors.senderName.message}</p>
              )}



              {/* sender email */}
              <label className="label font-bold text-sm">Rider Email</label>
              <input type="text" {...register('email')}
                defaultValue={user?.email}
                className="input w-full" placeholder="Email" />

              {/* sender region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend"> Regions</legend>
                <select {...register('region')} defaultValue="Pick a region" className="select w-full">
                  <option disabled={true}>Pick a region</option>
                  {
                    regions.map((r, index) => <option value={r} key={index}>{r}</option>)
                  }
                </select>
              </fieldset>

              {/* sender district */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Districts</legend>
                <select {...register('district')} defaultValue="Pick a district" className="select w-full">
                  <option disabled={true}>Pick a district</option>
                  {
                    districtsByRegion(riderRegion).map((r, index) => <option value={r} key={index}>{r}</option>)
                  }

                </select>
              </fieldset>





              {/* sender address */}
              <label className="label font-bold text-sm">Your Address</label>
              <input type="text" {...register('address')} className="input w-full" placeholder="Your Address" />






            </fieldset>

            {/* receiver Details */}
            <div>
              <fieldset className="fieldset">


                {/* Receiver name */}
                <label className="label font-bold text-sm">Driving License</label>
                <input type="text" {...register('license')} className="input w-full" placeholder="Driving License" />

                {/* Receiver email */}
                <label className="label font-bold text-sm">NID</label>
                <input type="text" {...register('nid')} className="input w-full" placeholder="NID" />


                {/* Receiver address */}
                <label className="label font-bold text-sm">BIKE</label>
                <input type="text" {...register('bike')} className="input w-full" placeholder="Bike" />

              <input type="submit" className='btn  md:mt-5 mt-3 w-full  btn-primary text-black' value="Apply as a Rider" />

              </fieldset>
              
            </div>

          </div>

          <div>
            <img src={rider} alt="" />
          </div>

        </div>

      </form>
    </div>
  );
};

export default Rider;