import React, { useState, useEffect } from 'react'; 
import { Link, useLoaderData, useParams } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


import { getStoredList, addToStoredList } from '../Body/Utilitiles/Install';

import downloadImage from '../../assets/icon-downloads.png'
import ratingImage from '../../assets/icon-ratings.png'
import reviewImage from '../../assets/icon-review.png'

const Details = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id);

    const datas = data.find(details => details.id === idInt);

    const [isInstalling, setIsInstalling] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);

    
    useEffect(() => {
        const storedList = getStoredList();
        if (storedList.includes(idInt)) {
            setIsInstalled(true);
        }
    }, [idInt]);

    const handleInstall = () => {
        
        const result = addToStoredList(idInt);

        if (result.success) {
            setIsInstalling(true); 
            
            setTimeout(() => {
                setIsInstalling(false);
                setIsInstalled(true);
                toast.success(`${datas.title} successfully installed!`);
            }, 2000);
        } else {
        
            toast.warn(result.message);
        }
    };

    if (!datas) return <p className="text-center mt-20">Loading...</p>;

    return (
        <div className='mx-10 my-10'>
            <div className='flex gap-10 mt-5'>
                <img className='rounded-2xl w-48 h-48' src={datas.image} alt={datas.title} />
                <div>
                    <h3 className='text-2xl font-bold mb-2'>{datas.title}</h3>
                    <h3>Developed by: {datas.companyName}</h3>
                    <div className="divider"></div>
                    
                    <div className='flex gap-5 mt-5'>
                        <div><img src={downloadImage} alt="" /><p>Downloads</p><b>{datas.downloads}</b></div>
                        <div><img src={ratingImage} alt="" /><p>Ratings</p><b>{datas.ratingAvg}</b></div>
                        <div><img src={reviewImage} alt="" /><p>Reviews</p><b>{datas.reviews}</b></div>
                    </div>

                    <div className='mt-5'>
                   <button 
                            onClick={handleInstall}
                            disabled={isInstalling || isInstalled} 
                            className={`p-3 rounded text-white font-medium transition-all ${
                                isInstalled 
                                ? 'bg-green-500 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-[#632ee3] to-[#9f62f2] active:scale-95'
                            }`}
                        >
                            {isInstalling ? (
                                <span className="flex items-center gap-2">Installing...</span>
                            ) : isInstalled ? (
                                "Installed"
                            ) : (
                                `Install now (${datas.size}MB)`
                            )}
                        </button>
                        
                    </div>
                </div>
            </div>

            <div className='mt-10 p-5 bg-gray-50 rounded-lg'>
                <h4 className='text-xl font-semibold mb-3'>Description</h4>
                {datas.description}
            </div>
            
            <ToastContainer position="top-center" autoClose={2000} />
        </div>
    );
};

export default Details;
