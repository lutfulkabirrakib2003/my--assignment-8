import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredList } from '../Body/Utilitiles/Install'

const Installationtwo = () => {
    const allAppsData = useLoaderData();
    const [installedApps, setInstalledApps] = useState([]);

    useEffect(() => {

        const storedIds = getStoredList();


        const filteredApps = allAppsData.filter(app => storedIds.includes(app.id));

        setInstalledApps(filteredApps);
    }, [allAppsData]);

    return (
        <div className="mx-10 my-10">
            <h2 className="text-3xl font-bold mb-8 text-center">My Installed Apps</h2>
            <p className='mx-95 mb-20'>Explore All Trending Apps on the Market developed by us</p>

            {installedApps.length > 0 ? (
                <div className="  ">
                    {installedApps.map(app => (

                        <div key={app.id} className="flex justify-between items-center p-5  shadow-xl border  gap-4 m-5  ">
                            <div className=' flex items-center gap-2'>
                                <img src={app.image} alt={app.title} className="w-20 h-20 rounded-xl" />
                                <div>


                                    <h3 className="text-xl font-bold">{app.title}</h3>
                                    <div className='flex gap-2'>
                                    <p className="text-gray-500">{app.downloads}</p>
                                    <p className="">{app.ratings.count}</p>
                                    <p className="">{app.size}</p>
                                    </div>
                                </div>
                            </div>

                            <button className="btn btn-sm btn-success mt-2 text-white">Uninstall</button></div>


                    ))}
                </div>
            ) : (
                <div className="text-center mt-20">
                    <h3 className="text-2xl text-gray-400">No apps installed yet!</h3>
                </div>
            )}
        </div>
    );
};

export default Installationtwo;