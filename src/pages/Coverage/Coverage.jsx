import React, { useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useLoaderData } from 'react-router';

const Coverage = () => {
  const position = [23.6850, 90.3563];
  const serviceCenters = useLoaderData();
  const mapRef = useRef(null);
  // console.log(serviceCenters);

  const handleSearch = (e) => {
    e.preventDefault();
    const location = e.target.location.value;
    const district = serviceCenters.find(c => c.district.toLowerCase().includes(location.toLowerCase()));
    if (district) {
      const coord = [district.latitude, district.longitude];
      // console.log(district, coord);
      mapRef.current.flyTo(coord, 14)

    }
  }


  return (
    <div className='min-h-screen rounded-2xl  bg-white md:mx-0 mx-4 px-4 md:px-20 md:py-10 my-10 py-10 md:mb-20'>
      <h2 className='md:text-4xl text-3xl pt-5 font-bold'>We are available in 64 districts</h2>
      <div>
        {/* search */}
        <form className='py-10 border-b-2 border-gray-300' onSubmit={handleSearch}>
          <label className="input rounded-l-full rounded-r-full">
            <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" className="grow" placeholder="Search" name='location' />
          </label>
        </form>
        <h1 className='text-4xl py-10 font-bold'>We deliver almost all over Bangladesh</h1>
      </div>
      {/*  */}
      <div className=' w-full h-[800px]'>
        <MapContainer
          center={position}
          zoom={8}
          scrollWheelZoom={false}
          className='h-[800px]'
          ref={mapRef}
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {
            serviceCenters.map((center, index) => <Marker
              key={index}
              position={[center.latitude, center.longitude]}>
              <Popup>
                <strong>{center.district}</strong> <br />
                Service Area: {center.covered_area.join(', ')}
              </Popup>
            </Marker>)
          }
        </MapContainer>
      </div>

    </div>
  );
};

export default Coverage;