import React from 'react';

const IMG_URL = 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/9/1/f4cd69dc-017f-4a52-a01e-de86a188005b_22735.JPG';

const RestaurantCard = () => {
  return (
    <div className='m-2 p-2 bg-gray-50 rounded-lg shadow-md border border-gray-200 hover:bg-gray-100 w-64 h-[350px]'>
        <div>
            <img className='w-60 h-40 rounded-lg' src={IMG_URL} alt='restaurant_image' />
        </div>
        <div className='m-2'>
            <h3 className='font-bold text-lg'>Restaurant Name</h3>
            <p className='text-sm text-gray-600 my-2'>Cuisine: North Indian, Chinese</p>
            <p className='text-sm text-gray-600'>Rating: 4.2 ⭐ Delivery in 45 mins</p>
        </div>
    </div>
  );
};

export default RestaurantCard;