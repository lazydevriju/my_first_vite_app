import React from 'react'
import ResturantCard from './ResturantCard'

const ResturantContainer = () => {
  return (
    <div className='flex flex-wrap justify-center'>
      <ResturantCard />
      <ResturantCard />
      <ResturantCard />
      <ResturantCard />
    </div>
  );
};

export default ResturantContainer
