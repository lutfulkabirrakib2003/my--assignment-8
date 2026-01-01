import React, { useState } from 'react'; 
import { useLoaderData, useParams } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import downloadImage from '../../assets/icon-downloads.png'
import ratingImage from '../../assets/icon-ratings.png'
import reviewImage from '../../assets/icon-review.png'

const TwoDetails = () => {
    const data = useLoaderData();
    const { id } = useParams();
    const idInt = parseInt(id);

    const datas = data.find(details => details.id === idInt);

    
    const [isInstalling, setIsInstalling] = useState(false);
    const [isInstalled, setIsInstalled] = useState(false);

    const handleInstall = () => {
        setIsInstalling(true); 

    
        setTimeout(() => {
            setIsInstalling(false);
            setIsInstalled(true);
            toast.success(`${datas.title} successfully installed!`);
        }, 2000);
    };

    if (!datas) return <p>Loading...</p>;

    return (
        <div className='mx-10 my-10'>
            <div className='flex gap-10 mt-5'>
                <img className='rounded-2xl w-48 h-48' src={datas.image} alt="" />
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
                            className={`p-3 rounded text-white transition-all ${
                                isInstalled 
                                ? 'bg-green-500 cursor-not-allowed' 
                                : 'bg-gradient-to-r from-[#632ee3] to-[#9f62f2]'
                            }`}
                        >
                            {isInstalling ? (
                                <span className="flex items-center gap-2">
                                    Installing...
                                </span>
                            ) : isInstalled ? (
                                "Installed"
                            ) : (
                                `Install now (${datas.size}MB)`
                            )}
                        </button>
                    </div>
                </div>
            </div>

          
            <div className='mt-10'>{datas.description}</div>
            <ToastContainer position="top-center" />
        </div>
    );
};

export default TwoDetails;