import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets, icons } from '../assets/assets';
import Title from '../components/Title.jsx'
import ProductItem from '../components/ProductItem.jsx'

const Collection = () => {

  const DropDown = icons.drop;
  const { products , search , showSearch } = useContext(ShopContext);
  const [showFilter,useShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState ([]);
  const [sortType,setSortType] = useState('relevent');


  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev=> prev.filter(item => item !== e.target.value))
    }

    else {
      setCategory(prev => [...prev,e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev=> prev.filter(item => item !== e.target.value))
    }
    else {
      setSubCategory(prev => [...prev,e.target.value])
    }
  }

  const applyFilter = () => {
    let productsCopy = products.slice();

    if (showSearch && search ) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0){
      productsCopy = productsCopy.filter(item => category.includes(item.category))
    }

      if (subCategory.length > 0) {
        productsCopy = productsCopy.filter(item => subCategory.includes(item.subcategory))
      }
    setFilterProducts(productsCopy)
  }

  const sortProducts = () => {

    let fpCopy = filterProducts.slice();

    switch(sortType) {
      case `low-high`:
        setFilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)))
        break;

        case `high-low`:
          setFilterProducts(fpCopy.sort((a,b) => b.price - a.price))
          break;

          default:
            applyFilter();
            break;
        
    }
  }

  useEffect(() => {
    applyFilter();
  },[category,subCategory,search,showSearch])

  useEffect(() => {
  sortProducts();
  },[sortType])

 
  return (
    
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/*Filter Options */}
      <div className='min-w-60!'>
        <p onClick={()=> useShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS</p>
        <DropDown className={`h-3 sm:hidden ${showFilter ? 'rotate-180' : ''}`}/>

{/*Category Filters */}
<div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
  <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
  <div className='flex flex-col gap-2 text-sm font-light text-gray-700'></div>
  <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Accessories'} onChange={toggleCategory} /> Accessories
      </p>
    <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Computers'} onChange={toggleCategory} />Computers

  </p>

</div>
{/*SubCategory filters */}
    <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>
  <p className='mb-3 text-sm font-medium'>TYPE</p>
  <div className='flex flex-col gap-2 text-sm font-light text-gray-700'></div>
  <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Laptop'} onChange={toggleSubCategory} /> Laptops
      </p>
    <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Monitors'} onChange={toggleSubCategory} /> Monitors
  </p>
   <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Mice'} onChange={toggleSubCategory} /> Mice
  </p>
  <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Tablets'} onChange={toggleSubCategory} /> Tablets
  </p>
  <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Smartwatches'} onChange={toggleSubCategory} /> Smartwatches
  </p>
  <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'Keyboards'} onChange={toggleSubCategory} /> Keyboards
  </p>
  <p className='flex gap-2'>
    <input className='w-3' type="checkbox" value={'headphones'} onChange={toggleSubCategory} /> Headphones
  </p>
 

</div>
      </div>

      {/*Right Side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4 '>
          <Title text1={'ALL'} text2={'COLLECTIONS'}></Title>
          {/*Product Sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevent">Sort by : Relevent</option>
            <option value="low-high">Sort by : Low to High</option>
            <option value="high-low">Sort by : Hight to Low</option>

          </select>

        </div>
        {/*Map Product */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
          filterProducts.map((item, index)=>(
            <ProductItem key={index} name={item.name} id={item.id} price={item.price} image={item.images[0]} />
          ))
          }
        </div>

      </div>
    </div>
  )
}

export default Collection