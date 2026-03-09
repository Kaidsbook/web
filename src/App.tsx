/* eslint-disable @typescript-eslint/no-empty-function */
// import { motion } from 'framer-motion'
import ReactPixel from 'react-facebook-pixel'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import FormContainer from './pages/Crear'
import Home from './pages/Home'
import Nosotros from './pages/Nosotros'
import Thanks from './pages/Thanks'
import BookGenerator from './pages/BookGenerator'

function App(): JSX.Element {
  ReactPixel.init('327878550184618')

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/crear" element={<FormContainer />} />
        <Route path="/generar" element={<BookGenerator />} />
        <Route path="/thanks" element={<Thanks />} />
      </Routes>
    </Router>
  )
}

export default App
