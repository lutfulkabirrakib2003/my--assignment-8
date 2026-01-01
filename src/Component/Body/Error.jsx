import React from 'react';
import errorImage from '../../assets/error-404.png'
import { Link } from 'react-router';

const Error = () => {
    return (
        <div className='flex flex-col  items-center'>
            <img src={errorImage} alt="" />
            <h1 className='text-3xl font-bold'>Oops, page not found!</h1>
            <p className='mt-2'>The page you are looking for is not available.</p>
            <Link to={'/'}> <a href=""><button className=' bg-gradient-to-r from-[#632ee3] to-[#9f62f2] p-3 mt-3 text-white rounded-xl '>Go Back</button></a></Link>
            
        </div>
    );
};

export default Error;
