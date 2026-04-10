import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';

const Cart = () => {
  const { products, currency, cartItems } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];

    for (const itemId in cartItems) {
      const quantity = cartItems[itemId];
      if (quantity > 0) {
        const product = products.find((p) => p._id === itemId);
        if (product) {
          tempData.push({
            _id: itemId,
            quantity,
            product,
          });
        }
      }
    }

    setCartData(tempData);
    console.log(tempData);
  }, [cartItems, products]);

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>
      
      <div>
        {cartData.map((item, index) => {
          const { product, quantity } = item;

          return (
            <div key={index} className='py-4 border-t text-gray-700 grid grid-cols-[4fr_0.5fr] sm:grid-cols-[4fr_2fr] items-center gap-4'>
              <div className='flex items-start gap-6'>
                <img className='w-16 sm:w-20' src={product.images?.[0]} alt={product.name} />
                <div>
                  <p className='text-xs sm:text-lg font-medium'>{product.name}</p>
                  <p className='text-sm text-gray-500'>Quantity: {quantity}</p>
                  <p className='text-sm text-gray-500'>Price: {currency} {product.price}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cart;
