/**
 * App.jsx
 * Root component — wraps the entire application with CartProvider
 * so every page and component can access cart state.
 */

import { CartProvider } from './context/CartContext';
import AppRoutes        from './routes/AppRoutes';

const App = () => (
  <CartProvider>
    <AppRoutes />
  </CartProvider>
);

export default App;
