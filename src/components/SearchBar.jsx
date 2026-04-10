import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import { icons } from '../assets/assets';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useState } from 'react';

const SearchBar = () => {
  const SearchIcon = icons.search;
  const Cross = icons.cross;

  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const location = useLocation();
  const [visible,setVisible] = useState(false);
  
  useEffect(()=>{
   if (location.pathname.includes('Collection')) {
    
    setVisible(true);
   }

   else{
    setVisible(false);
   }
  },[location])

  return showSearch && visible ? (
    <div className='border-t border-b border-gray-200 bg-gray-50 text-center py-4'>
      <div className='relative inline-flex items-center justify-between border border-gray-300 px-5 py-3 mx-auto rounded-full shadow-sm w-11/12 sm:w-1/2 bg-white'>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-1 bg-transparent text-sm outline-none placeholder-gray-400'
          type="text"
          placeholder='Search products...'
        />
        <SearchIcon className='w-4 text-gray-500 ml-2' />
        <Cross
          onClick={() => setShowSearch(false)}
          className='w-4 text-gray-400 ml-3 cursor-pointer hover:text-black transition'
        />
      </div>
    </div>
  ) : null;
}

export default SearchBar;
