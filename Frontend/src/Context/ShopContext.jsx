import React, { createContext, useState } from "react";
import all_product from "../assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};

    for (let index = 0; index < all_product.length; index++) {
        cart[all_product[index].id] = 0;
    }

    return cart;
};

const ShopContextProvider = (props) => {

    const [CartItems, setCartItems] = useState(getDefaultCart());

    
    const addToCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1
        }));
    };

    
    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: Math.max((prev[itemId] || 0) - 1, 0)
        }));
    };

    
    const getTotalCartAmount = () => {
        let totalAmount = 0;

        for (const item in CartItems) {
            if (CartItems[item] > 0) {
                const itemInfo = all_product.find(
                    (product) => product.id === Number(item)
                );

                if (itemInfo) {
                    totalAmount += itemInfo.new_price * CartItems[item];
                }
            }
        }

        return totalAmount;
    };

    const contextValue = {
        all_product,
        CartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;
