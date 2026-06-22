

import { CartProvider } from './context/CartContext';
import AppRoutes        from './routes/AppRoutes';

const App = () => (
  <CartProvider>
    <AppRoutes />
  </CartProvider>
);

export default App;
