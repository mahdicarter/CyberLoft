import React, { useContext, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import { assets, icons } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');

  const StarIcon = icons.star;

  const fetchProductData = async () => {
    products.map((item) => {
      if (item.id === productId) {
        setProductData(item);
        setImage(item.images[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  return productData ? (
    <div className='border-t-2 pt-10 px-4 sm:px-10 transition-opacity ease-in duration-500 opacity-100'>
      {/* Product Data */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row bg-white rounded-lg shadow-sm p-4 sm:p-6'>

        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {
              productData.images.map((item, index) => (
                <img
                  onClick={() => setImage(item)}
                  src={item}
                  key={index}
                  className='w-1/4 sm:w-full sm:mb-3 mr-2 last:mr-0 flex-shrink-0 cursor-pointer border border-gray-200 hover:border-black rounded'
                  alt=""
                />
              ))
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto rounded-md shadow-md' src={image} alt="" />
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <StarIcon className="w-3.5 text-orange-400" />
            <StarIcon className="w-3.5 text-orange-400" />
            <StarIcon className="w-3.5 text-orange-400" />
            <StarIcon className="w-3.5 text-orange-200" />
            <StarIcon className="w-3.5 text-orange-200" />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>

          {/* Product Specs */}
          {productData.specs && (
            <div className="mt-5 text-gray-700 text-sm space-y-2">
              {Object.entries(productData.specs).map(([key, value]) => (
                <div key={key} className="flex gap-2">
                  <span className="font-semibold capitalize w-32">{key}:</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          )}

          <br />
          <button onClick={()=>addToCart(productData.id)} className='bg-black text-white px-8 py-3 text-sm rounded hover:bg-gray-800 transition'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5 text-gray-400' />
          <br />
          <div className='text-sm text-gray-500 flex flex-col gap-1 mt-4'>
            <p>✅ 100% Original Product</p>
            <p>💵 Cash on Delivery available</p>
            <p>🔄 Easy return & exchange within 7 days</p>
          </div>
        </div>
      </div>

      {/* Description and review section */}
      <div className='mt-20'>
        <div className='flex border-b text-sm'>
          <button className='px-5 py-3 border-b-2 border-black font-medium'>Description</button>
          <button className='px-5 py-3 text-gray-500 hover:text-black transition'>
            Reviews <span className='text-gray-400'>(122)</span>
          </button>
        </div>

        <div className='flex flex-col gap-4 px-6 py-6 text-sm text-gray-700 bg-gray-50 rounded-md shadow-sm'>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora perferendis eum sunt minus facere fuga
            incidunt earum, cumque ipsa itaque recusandae iure quos rerum facilis repellat quas saepe doloribus consectetur.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Exercitationem rem, minima, ab explicabo modi magni
            amet provident excepturi tempore dicta officia accusamus nisi facere, ipsum nostrum delectus adipisci maxime? Illo.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <RelatedProducts category={productData.category} subCategory={productData.subcategory} />
    </div>
  ) : <div className='opacity-0' />;
};

export default Product;
