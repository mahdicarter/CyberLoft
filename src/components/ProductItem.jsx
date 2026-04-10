import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';


const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  return (
    <div className="flex flex-col h-full rounded-md p-2">
      <Link to={`/product/${id}`} className="text-gray-700 cursor-pointer flex flex-col h-full">
        <div className="overflow-hidden w-full h-48">
          <img
            src={image}
            alt={name}
            className="object-contain w-full h-full hover:scale-110 transition ease-in-out"
          />
        </div>
        <div className="mt-3 flex flex-col justify-between flex-grow">
          <p className="text-sm">{name}</p>
          <p className="text-sm font-medium mt-1">{currency}{price}</p>
        </div>
      </Link>
    </div>
  );
};

export default ProductItem