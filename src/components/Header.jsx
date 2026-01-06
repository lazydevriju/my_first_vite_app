import React from 'react';
import {APP_LOGO_URL} from '../utilities/Constants';

const Header = () => {
  return (
    <div className='flex flex-wrap justify-between border border-gray-600 shadow-lg rounded-lg m-1 bg-green-50'>
      <div>
        <img className='w-16 m-4 rounded-lg' src={APP_LOGO_URL} alt='app_logo' />
      </div>
      <nav className='m-2'>
        <ul className='flex flex-wrap m-4 p-4 font-semibold text-lg text-slate-600'>
          <li className='mr-4'>Home</li>
          <li className='mr-4'>About</li>
          <li className='mr-4'>Contact</li>
          <li className='mr-4'>Cart</li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;