import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const sessionId = searchParams.get('session_id');
  const axiosSecure = useAxiosSecure();

  console.log(sessionId);

  useEffect(() => {
    if (sessionId) {
      axiosSecure.patch(`/payment-success?session_id=${sessionId}`)
        .then(res => {
          console.log(res.data);
          setPaymentInfo({
            transactionId: res.data.transactionId,
            trackingId: res.data.trackingId
          })
        })
    }

  }, [sessionId, axiosSecure])

  return (
    <div>
      <h2 className='text-4xl'>Pyament Successful</h2>
     
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Your TransactionId</th>
              <th>Your Parcel TrackingId</th>

            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>{paymentInfo.transactionId}</td>
              <td>{paymentInfo.trackingId}</td>

            </tr>


          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentSuccess;