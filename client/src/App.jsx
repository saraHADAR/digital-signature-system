import { Routes, Route } from 'react-router-dom'
import UploadPage from './pages/UploadPage'
import SignaturePage from './pages/SignaturePage'
import SuccessPage from './pages/SuccessPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50" dir="rtl">
      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/sign/:sessionId" element={<SignaturePage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App