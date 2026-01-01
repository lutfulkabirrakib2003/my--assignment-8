import React from 'react';
import downloadimage from '../../assets/icon-downloads.png';
import ratingimage from '../../assets/icon-ratings.png';
import { Link } from 'react-router';

const Twoelve = ({ datas }) => {
    const { image, title, downloads,
        ratingAvg,id
    } = datas
    return (
        <Link to={`/details/${id}`}> <div>
              
             {/* <div className='mx-100'>
                <h1 className='mx-27 text-3xl font-bold'>Trending Apps</h1>
                <p className='mt-2'>Explore All Trending Apps on the Market developed by us</p>
            </div> *
              */}
            <div className='border border-2 border-white p-5 rounded-2xl bg-[#f1f5e8]'>
                 {/* <div className='border border-2 border-white p-5 rounded-2xl bg-[#f1f5e8]'>  */}

                <div className='p-4 bg-white rounded-xl '>
                    <img className='bg-[#fff0e1] rounded-xl' src={image} alt="" />
                </div>
                <div className='bg-white font-bold'>
                    <h1>{title}</h1>
                </div>
                <div className='flex justify-between bg-white  '>
                    <span className='flex items-center gap-1 px-1 '>
                        <img className='w-[15px] h-[15px]' src={downloadimage} alt="" />
                        {downloads}</span>
                    <span className='flex items-center gap-1  px-1'>
                        <img className='w-[15px] h-[15px]' src={ratingimage} alt="" />
                        {ratingAvg}</span>
                </div>

            </div>
        </div>
        </Link>
       
    );
};

export default Twoelve;