import React from 'react';
import Container from './Container';

const Counterbox = ({userData}) => {
  
  const pendingData = userData.filter(data => data.status === "Pending");
  const submittedData = userData.filter(data => data.status === "Submitted");
  const reviewedData = userData.filter(data => data.status === "Reviewed");
  
    return (
        <Container>
    <div className='grid grid-cols-3 gap-4 my-[50px] px-8'>
      <div className="h-[250px] bg-gray-600 rounded-md flex flex-col items-center justify-center">
        <h1 className='text-white font-bold text-4xl'>Pending</h1>
        <p className='text-white font-semibold text-2xl'>{pendingData.length}</p>
      </div>
      <div className="h-[250px] bg-purple-500 rounded-md flex flex-col items-center justify-center">
        <h1 className='text-white font-bold text-4xl'>Submitted</h1>
        <p className='text-white font-semibold text-2xl'>{submittedData.length}</p>
      </div>
      <div className="h-[250px] bg-teal-500 rounded-md flex flex-col items-center justify-center">
        <h1 className='text-white font-bold text-4xl'>Reviewed</h1>
        <p className='text-white font-semibold text-2xl'>{reviewedData.length}</p>
      </div>
    </div>
        </Container>
    );
};

export default Counterbox;