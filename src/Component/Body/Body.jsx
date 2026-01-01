import React from 'react';
import Banner from './Banner';
import { Link, useLoaderData } from 'react-router';
import Eight from './Eight';

const Body = () => {
  const data =useLoaderData();
  
    return (
        <div>
      <Banner></Banner>
      <div className='mx-100 mt-5'>
        <h1 className='mx-27 text-3xl font-bold'>Trending Apps</h1>
        <p className='mt-2'>Explore All Trending Apps on the Market developed by us</p>
      </div>
      <Eight data={data}></Eight>
      <Link to={'/bookdetails'}> <div className='mx-140 '>  <button className=' bg-gradient-to-r from-[#632ee3] to-[#9f62f2] p-3 rounded mx-5'>Show All</button></div></Link>
        
            
        </div>
    );
};

export default Body;