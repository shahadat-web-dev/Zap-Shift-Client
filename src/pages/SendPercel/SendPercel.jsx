import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useLoaderData, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import useAuth from '../../hooks/useAuth';

const SendPercel = () => {
  const { register,
    handleSubmit,
    control,
    formState: { errors } } = useForm();
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();


  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map(c => c.region);
  const regions = [...new Set(regionsDuplicate)];
  // console.log(regions);
  const senderRegion = useWatch({ control, name: 'senderRegion' });
  const receiverRegion = useWatch({ control, name: 'receiverRegion' });

  const districtsByRegion = region => {
    const regionDistricts = serviceCenters.filter(c => c.region === region);
    const districts = regionDistricts.map(d => d.district);
    return districts;
  }

  const handleSendParcel = data => {
    console.log(data);
    const isDocument = data.parcelType === 'document';
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    }
    else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      }
      else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isDocument ? extraWeight * 40 : extraWeight * 40 + 40;
        cost = minCharge + extraCharge
      }
    }
    console.log('cost', cost);
    data.cost = cost;


    Swal.fire({
      title: "Agree with the Cost ?",
      text: `You will be charged (${cost}) taka ?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm and Continue Payment!"
    }).then((result) => {
      if (result.isConfirmed) {

        axiosSecure.post('/parcels', data)
          .then(res => {
            console.log('after saving parcel', res.data);
            if (res.data.insertedId) {
              navigate('/dashboard/my-parcels')
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Parcel has created. plaease Pay",
                showConfirmButton: false,
                timer: 2500
              });
            }
          })


      }
    });

  }

  return (
    <div className='bg-white p-4 rounded-2xl mb-10'>
      <h2 className='md:text-5xl text-3xl pt-2 font-bold'>Send A Parcel</h2>
      <form className='mt-12 p-4 text-black' onSubmit={handleSubmit(handleSendParcel)}>
        {/* parcel type*/}
        <div>

          <label className="label mr-4">
            <input type="radio" {...register('parcelType')} value="document" className="radio" defaultChecked />
            Document</label>

          <label className="label">
            <input type="radio" {...register('parcelType')} value="non-document" className="radio" />
            Non-Document</label>

        </div>

        {/* parcel info: name, weight */}
        <div className='grid grid-cols-1 my-8 gap-12 md:grid-cols-2 '>
          <fieldset className="fieldset">
            <label className="label font-bold text-sm">Parcel Name</label>
            <input type="text" {...register('parcelName')} className="input w-full" placeholder="Parcel Name" />
          </fieldset>

          <fieldset className="fieldset">
            <label className="label font-bold text-sm">Parcel Weight (kg)</label>
            <input type="number" {...register('parcelWeight')} className="input w-full" placeholder="Parcel Weight" />
          </fieldset>
        </div>

        {/* two column */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>

          {/* sender Details */}
          <fieldset className="fieldset">
            <h4 className="text-2xl font-semibold">Sender Details</h4>

            {/* sender name */}
            <label className="label font-bold text-sm">Sender Name</label>
            <input type="text" {...register('senderName')}
              defaultValue={user?.displayName}
              className="input w-full" placeholder="Sender Name" />
            {errors.senderName && (
              <p className="text-red-500 text-sm">{errors.senderName.message}</p>
            )}



            {/* sender email */}
            <label className="label font-bold text-sm">Sender Email</label>
            <input type="text" {...register('senderEmail')}
              defaultValue={user?.email}
              className="input w-full" placeholder="Sender Email" />

            {/* sender region */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Regions</legend>
              <select {...register('senderRegion')} defaultValue="Pick a region" className="select w-full">
                <option disabled={true}>Pick a region</option>
                {
                  regions.map((r, index) => <option value={r} key={index}>{r}</option>)
                }
              </select>
            </fieldset>

            {/* sender district */}
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Sender Districts</legend>
              <select {...register('senderDistrict')} defaultValue="Pick a district" className="select w-full">
                <option disabled={true}>Pick a district</option>
                {
                  districtsByRegion(senderRegion).map((r, index) => <option value={r} key={index}>{r}</option>)
                }

              </select>
            </fieldset>





            {/* sender address */}
            <label className="label font-bold text-sm">Sender Address</label>
            <input type="text" {...register('senderAddress')} className="input w-full" placeholder="Sender Address" />

            {/* sender phone No. */}
            <label className="label font-bold text-sm">Sender Phone</label>
            <input type="number" {...register('senderPhone')} className="input w-full" placeholder="Sender Phone" />



            {/*Pickup Instruction  */}
            <label className="label font-bold text-sm">Pickup Instruction </label>
            <textarea placeholder="Pickup Instruction " className="textarea textarea-xl text-lg w-full"></textarea>

            <p className='text-xl font-medium py-5'>* PickUp Time 4pm-7pm Approx.</p>


          </fieldset>

          {/* receiver Details */}
          <div>
            <fieldset className="fieldset">
              <h4 className="text-2xl font-semibold">Receiver Details</h4>

              {/* Receiver name */}
              <label className="label font-bold text-sm">Receiver Name</label>
              <input type="text" {...register('receiverName')} className="input w-full" placeholder="Receiver Name" />

              {/* Receiver email */}
              <label className="label font-bold text-sm">Receiver Email</label>
              <input type="text" {...register('receiverEmail')} className="input w-full" placeholder="Receiver Email" />


              {/* receiver region */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Receiver Regions</legend>
                <select {...register('receiverRegion')} defaultValue="Pick a region" className="select w-full">
                  <option disabled={true}>Pick a region</option>
                  {
                    regions.map((r, index) => <option value={r} key={index}>{r}</option>)
                  }
                </select>
              </fieldset>

              {/* receiver district */}
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Receiver District</legend>
                <select {...register('receiverDistrict')} defaultValue="Pick a district" className="select w-full">
                  <option disabled={true}>Pick a district</option>
                  {
                    districtsByRegion(receiverRegion).map((d, index) => <option key={index} value={d}>{d}</option>)
                  }
                </select>
              </fieldset>


              {/* Receiver address */}
              <label className="label font-bold text-sm">Receiver Address</label>
              <input type="text" {...register('receiverAddress')} className="input w-full" placeholder="Receiver Address" />

              {/* Receiver phone No. */}
              <label className="label font-bold text-sm">Receiver Phone</label>
              <input type="number" {...register('receiverPhone')} className="input w-full" placeholder="Receiver Phone" />



              {/*Delivery Instruction  */}
              <label className="label font-bold text-sm">Delivery Instructionn </label>
              <textarea placeholder="Delivery Instruction " className="textarea textarea-xl text-lg w-full"></textarea>

            </fieldset>
          </div>

        </div>
        <input type="submit" className='btn btn-primary text-black' value="Proceed to Confirm Booking" />
      </form>
    </div>
  );
};

export default SendPercel;