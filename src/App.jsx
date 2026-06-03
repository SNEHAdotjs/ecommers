import { Container } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import Header from './components/Header'
import Footer from './components/footer'
import Banner from './pages/banner'
import Home from './pages/home'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Contact from './pages/contact'
import About from './pages/about'
import Login from './pages/login'
import Register from './pages/register'
import Products from './components/product'
import ProductDetails from './pages/productDeatails'
import PageNotFound from './pages/pagenotfound'
import { useState } from 'react'
import Cart from './pages/cart'

function App(){

  const products =[

    {
      id: 1,
      name: 'Beauty Essentials Kit',
      description:
        'Premium skincare and beauty products designed for daily self-care and glowing skin.',
      price: 3000,
      image:
        'https://swissbeauty.in/cdn/shop/files/720x720_1.jpg?v=1748632478&width=620',
        quantity:1
    },

    {
      id: 2,
      name: 'Parachute Coconut Oil',
      description:
        'Pure coconut hair oil for healthy, shiny, and strong hair with natural nourishment.',
      price: 500,
      image:
        'https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/ciw/2026/4/23/84c9bd36-2d1c-490b-8315-22537979eefc_84923.1_MN_051dfc86-7fea-4b30-afd2-ff6a10154356.jpg',
   quantity:1
      },

    {
      id: 3,
      name: 'Body Spray Perfume',
      description:
        'Refreshing long-lasting body spray with a premium fragrance for everyday freshness.',
      price: 3000,
      image:
        'https://images.pexels.com/photos/279480/pexels-photo-279480.jpeg',
   quantity:1
      },

  ];

  const [cart,setCart] = useState([])




  return (
    <div >




      <BrowserRouter>
        <Header />
        <Routes>

          <Route path='/' element={<Home product={products} />} />
          <Route path='/Home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/Register' element={<Register />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/products' element={<Products product={products} />} />
          <Route path='/viewmore/:id' element={<ProductDetails product={products} cart={cart} setCart={setCart} />} />
          <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>} />
          <Route path='*' element={<PageNotFound />} />

        </Routes>
        <Footer />
      </BrowserRouter>



    </div>
  )
}

export default App