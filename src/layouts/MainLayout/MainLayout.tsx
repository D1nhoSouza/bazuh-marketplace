
import { Outlet } from 'react-router-dom'

import Header from '../../components/Header/Header'

import Navbar from '../../components/Navbar/Navbar'

import Footer from '../../components/Footer/Footer'

import './MainLayout.css'

export default function MainLayout() {

  return (

    <div className="bazuh-app">

      <Header />

      <Navbar />

      <main className="main-content">

        <Outlet />

      </main>

      <Footer />

    </div>

  )
}
