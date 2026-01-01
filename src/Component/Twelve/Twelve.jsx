import React, { useState } from 'react'; 
import { useLoaderData } from 'react-router';
import Twoelve from './Twoelve';

const Twelve = () => {
  const allData = useLoaderData(); 
  const [searchText, setSearchText] = useState(""); 

  const filteredData = allData.filter(item => 
    item.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <div>
      <div className='mx-90 mt-10'>
        <h1 className='mx-25 text-3xl font-bold'>Our All Applications</h1>
        <p className='mt-2'>Explore All Apps on the Market developed by us. We code for Millions</p>
      </div>

      <div className='flex justify-between mx-2 mb-3 mt-2'>
        <span className='font-bold'>({filteredData.length}) Apps found</span>
        
        <label className="input flex items-center gap-2 border p-2 rounded-lg">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input 
            type="search" 
            placeholder="Search by title..." 
            className="grow"
            value={searchText}
            onChange={handleSearch} 
          />
        </label>
      </div>

      <div className='grid grid-cols-4 gap-4'>
       
        {
          filteredData.length > 0 ? (
            filteredData.map(datas => <Twoelve key={datas.id} datas={datas} />)
          ) : (
            <p className="col-span-4 text-center mt-5">No Apps Found!</p>
          )
        }
      </div>
    </div>
  );
};

export default Twelve;
