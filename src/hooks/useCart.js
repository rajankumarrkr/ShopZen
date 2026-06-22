

import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      '[ShopZen] useCart must be used inside a <CartProvider>. ' +
      'Make sure your component tree is wrapped with CartProvider.'
    );
  }

  return context;
};

export default useCart;
