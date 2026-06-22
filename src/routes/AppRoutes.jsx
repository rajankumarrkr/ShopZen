/**
 * AppRoutes.jsx
 *
 * Defines the client-side route tree.
 * All pages share the persistent <Navbar> layout.
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Home   from '../pages/Home';
import Cart   from '../pages/Cart';

const AppRoutes = () => (
  <BrowserRouter>
    {/* Navbar is rendered on every page */}
    <Navbar />

    {/* pt-16 offsets the fixed navbar height */}
    <main className="pt-16 min-h-screen bg-[#0a0b14]">
      <Routes>
        <Route path="/"     element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </main>
  </BrowserRouter>
);

export default AppRoutes;
