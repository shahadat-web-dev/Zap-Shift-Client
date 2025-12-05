import React from 'react';
import Banner from '../Banner/Banner';
import Works from '../Works/Works';
import OurService from '../ourService/OurService';
import Brands from '../Brands/Brands';
import PerselDelivery from '../PerselDelivery/PerselDelivery';
import CustomerSatisfaction from '../CustomerSatisfaction/CustomerSatisfaction';
import WhatOur from '../Whatour/WhatOur';
import Reviews from '../Reviews/Reviews';
import FAQSection from '../FAQSection/FAQSection';
import Coverage from '../../Coverage/Coverage';


const reviewsPromise = fetch('/reviews.json')
.then(res => res.json());

const Home = () => {
  return (
    <div>
      <Banner/>
      <Works/>
      <OurService/>
      <Brands/>
      <PerselDelivery/>
      <CustomerSatisfaction/>
      <WhatOur/>
      <Reviews reviewsPromise={reviewsPromise}></Reviews>
      <FAQSection/>
    </div>
  );
};

export default Home;