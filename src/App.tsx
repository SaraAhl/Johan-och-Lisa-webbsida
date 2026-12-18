
import { BrowserRouter, Routes, Route } from 'react-router'

import MainLayout from './components/layout/MainLayout'

import HomePage from './pages/public/HomePage'
import PropertiesPage from './pages/public/PropertiesPage'
import StablePage from './pages/public/StablePage'
import ContactPage from './pages/public/ContactPage'
import FaultReportPage from './pages/public/FaultReportPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Startsida */}
        <Route
          path="/"
          element={
            <MainLayout>
              <HomePage />
            </MainLayout>
          }
        />

        {/* Fastigheter */}
        <Route
          path="/fastigheter"
          element={
            <MainLayout>
              <PropertiesPage />
            </MainLayout>
          }
        />

        {/* Stallplatser */}
        <Route
          path="/stallplatser"
          element={
            <MainLayout>
              <StablePage />
            </MainLayout>
          }
        />

        {/* Kontakt */}
        <Route
          path="/kontakt"
          element={
            <MainLayout>
              <ContactPage />
            </MainLayout>
          }
        />

        {/* Felanmälan */}
        <Route
          path="/felanmalan"
          element={
            <MainLayout>
              <FaultReportPage />
            </MainLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App
