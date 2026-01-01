import React, { Suspense } from 'react';
import Eightwork from './Eightwork';

const Eight = ({ data }) => {
    console.log(data)
    return (
     
        <div className='grid grid-cols-4 gap-2  p-10'>
          


            <Suspense fallback={<span>loading.....</span>}>
                {data.map(datas => <Eightwork datas={datas}></Eightwork>)}

            </Suspense>
          

        </div>
       
    );
};

export default Eight;