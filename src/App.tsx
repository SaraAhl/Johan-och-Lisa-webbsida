import { BrowserRouter, Routes, Route } from 'react-router'
import MainLayout from './components/layout/MainLayout'
import HomePage from './pages/public/HomePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <HomePage />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App