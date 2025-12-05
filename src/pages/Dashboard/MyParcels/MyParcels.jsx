import React from 'react';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import { FaEdit } from 'react-icons/fa';
import { FaMagnifyingGlass, FaRegTrashCan } from 'react-icons/fa6';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const MyParcels = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ['myParcels', user?.email],

    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user.email}`)
      return res.data;
    }
  });

  const handleDelete = id => {
    console.log(id);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {

        axiosSecure.delete(`/parcels/${id}`)
          .then(res => {
            console.log(res.data);
            if (res.data.deletedCount) {
              // refresh the data UI
              refetch();
              Swal.fire({
                title: "Deleted!",
                text: "Your parcel resquest has been deleted.",
                icon: "success"
              });
            }
          })
      }
    });

  }

  const handlePayment = async (parcel) => {
   const paymentInfo = {
    cost: parcel.cost,
    parcelId: parcel._id,
    serderEmail: parcel.serderEmail,
    parcelName: parcel.parcelName,
    trackingId: parcel.trackingId
   }
   const res = await axiosSecure.post('/create-checkout-session', paymentInfo);
  console.log(res.data.url);
  window.location.assign(res.data.url);
   

  }



  return (
    <div>
      <h2>All of my poarcels : {parcels.length}</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Cost</th>
              <th>Payment</th>
              <th>Tracking Id</th>
              <th>Delivery Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              parcels.map((parcel, index) => <tr key={parcel._id}>
                <th>{index + 1}</th>
                <td>{parcel.parcelName}</td>
                <td>{parcel.cost}</td>
                <td>
                  {parcel.paymentStatus === 'paid' ?
                    <span className='text-green-400'>Paid</span>
                    :
                    <button
                    onClick={() => handlePayment(parcel)}
                      className="btn btn-sm text-black btn-primary">pay</button>

                  }
                </td>
                <td>
                  <Link to={`/parcel-track/${parcel.trackingId}`}>{parcel.trackingId}</Link>
                </td>
                <td>{parcel.deliveryStatus}</td>
                <td>
                  <button className='btn btn-square hover:bg-primary'>
                    <FaMagnifyingGlass size={18} />
                  </button>
                  <button className='btn mx-2 btn-square hover:bg-primary'>
                    <FaEdit size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(parcel._id)}
                    className='btn btn-square hover:bg-primary'>
                    <FaRegTrashCan size={18} />
                  </button>
                </td>
              </tr>)
            }

          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyParcels;