import { createContext } from "react";
import { products } from "../assets/assets";
import { useState } from "react";
import { useEffect } from "react";

export const ShopContext = createContext();

const ShopContextProvider = (props) =>{
    const currency = '$';
    const delivery_fee = 10;
    const [search,setSearch] = useState('');
    const[showSearch,setShowSearch] = useState(false);
    const [cartItems,setCartItems] = useState([]);
    
     const addToCart = (itemId) => {
    setCartItems((prevCart) => {
      const updatedCart = { ...prevCart };
      updatedCart[itemId] = (updatedCart[itemId] || 0) + 1;
      return updatedCart;
    });
  };

     const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      totalCount += cartItems[itemId];
    }
    return totalCount;
  };

    const value = {
            products, currency, delivery_fee,
            search,setSearch,showSearch,setShowSearch,
            cartItems,addToCart,
            getCartCount
    }
    return(
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;