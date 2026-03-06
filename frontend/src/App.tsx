import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Loads from './pages/Loads'
import Trucks from './pages/Trucks'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Shipment from './pages/Shipment'
import USSDHelp from './pages/USSDHelp'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="loads" element={<Loads />} />
          <Route path="trucks" element={<Trucks />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="profile" element={<Profile />} />
          <Route path="shipment/:id" element={<Shipment />} />
          <Route path="ussd-help" element={<USSDHelp />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
