
import Header from './components/Header/Header'

import Navbar from './components/Navbar/Navbar'

import Home from './pages/Home/Home'

import Footer from './components/Footer/Footer'

import './App.css'

function App() {

  return (

    <div className="bazuh-app">

      <Header />

      <Navbar />

      <main className="main-content">

        <Home />

      </main>

      <Footer />

    </div>

  )
}

export default App
