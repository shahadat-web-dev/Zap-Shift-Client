import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaTrashAlt, FaUserCheck } from 'react-icons/fa';
import { IoPersonRemoveSharp } from 'react-icons/io5';
import Swal from 'sweetalert2';
import { AiOutlineFolderView } from 'react-icons/ai';
import { ImInfo } from 'react-icons/im';

const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedRider, setSelectedRider] = React.useState(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);


  const { refetch, data: riders = [] } = useQuery({
        
    queryKey: ['riders', 'pending'],
 
    queryFn: async () => {
      const res = await axiosSecure.get('/riders');
      return res.data;
    }
  });

  console.log(riders)
  // delete 
  const handleDelete = rider => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this rider!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/riders/${rider._id}`)
          .then(res => {
            if (res.data.deletedCount > 0) {
              refetch();
              Swal.fire({
                position: "top-end",
                icon: "success",
                title: "Rider deleted successfully",
                showConfirmButton: false,
                timer: 2000
              });
            }
          })
      }
    });
  }


  //  
  const updateRiderStatus = (rider, status) => {
    const updateInfo = { status: status, email: rider.email }
    axiosSecure.patch(`/riders/${rider._id}`, updateInfo)
      .then(res => {
        if (res.data.modifiedCount) {
          refetch();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: `Rider status is set to ${status}`,
            showConfirmButton: false,
            timer: 2000
          });
        }
      })
  }



  const handleApproval = rider => {
    updateRiderStatus(rider, 'approved');
  }

  const handleRejection = rider => {
    updateRiderStatus(rider, 'rejected')
  }

  // 



  return (
    <div>
      <h2 className='text-4xl  py-5 font-semibold'>Riders Pending Approvel: {riders.length}</h2>
      <div className="overflow-x-auto w-full">
        <table className="table table-zebra min-w-[700px] text-sm md:text-base">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>District</th>
              <th>Application Status</th>
              <th>Work Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              riders.map((rider, index) => <tr key={rider._id}>
               
                
                <th>{index + 1}</th>
                <td>{rider.name}</td>
                <td>{rider.email}</td>
                <td>{rider.district}</td>
                <td>
                  {
                    <p className={`${rider.status === 'approved' ?
                      'text-green-400' : 'text-red-500'}`}>{rider.status}</p>
                  }
                </td>
                 <td>{rider.workStatus}</td>
                <td>
                  <button
                    className='btn'
                    onClick={() => {
                      setSelectedRider(rider);
                      setIsModalOpen(true);
                    }}
                  >
                    <ImInfo size={20} />
                  </button>

                  <button
                    onClick={() => handleApproval(rider)} className='btn ml-4'>
                    <FaUserCheck size={20} />
                  </button>
                  <button
                    onClick={() => handleRejection(rider)}
                    className='btn mx-4'>
                    <IoPersonRemoveSharp size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(rider)}
                    className='btn'>
                    <FaTrashAlt size={20} />
                  </button>
                </td>
              </tr>
              )}

          </tbody>
        </table>
       {
  isModalOpen && (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-start pt-20 z-[9999]">
      <div className="bg-white p-5 rounded-lg shadow-xl w-80 border">
        <h3 className="text-xl font-semibold mb-3">Rider Details</h3>

        <p><strong>Name:</strong> {selectedRider?.fullName || selectedRider?.name}</p>
        <p><strong>Email:</strong> {selectedRider?.email}</p>
        <p><strong>District:</strong> {selectedRider?.district}</p>
        <p><strong>Status:</strong> {selectedRider?.status}</p>

        <button
          onClick={() => setIsModalOpen(false)}
          className="btn btn-sm text-black btn-primary mt-4 w-full">
          Close
        </button>
      </div>
    </div>
  )
}


      </div>
    </div>
  );
};

export default ApproveRiders;