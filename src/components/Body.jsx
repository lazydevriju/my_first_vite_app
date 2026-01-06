import React from 'react';
import ResturantContainer from './ResturantContainer';

const Body = () => {
  return (
    <div className="m-1">
      <div className="my-2">
        Search
      </div>
      <div>
        <ResturantContainer />
      </div>
    </div>
  );
};

export default Body;