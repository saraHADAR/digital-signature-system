import { AlertTriangle, Home, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg w-full text-center fade-in">
        {/* Error Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="h-12 w-12 text-red-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            דף לא נמצא
          </h1>
          <p className="text-gray-600">
            הקישור שביקשת לא קיים או שפג תוקפו
          </p>
        </div>

        {/* Possible Reasons */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-right">
          <h3 className="font-semibold text-gray-800 mb-3">סיבות אפשריות:</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-start space-x-2 space-x-reverse">
              <ArrowRight className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" />
              <span>הקישור שגוי או לא שלם</span>
            </li>
            <li className="flex items-start space-x-2 space-x-reverse">
              <ArrowRight className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" />
              <span>המסמך כבר נחתם</span>
            </li>
            <li className="flex items-start space-x-2 space-x-reverse">
              <ArrowRight className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" />
              <span>פג תוקף הקישור (24 שעות)</span>
            </li>
            <li className="flex items-start space-x-2 space-x-reverse">
              <ArrowRight className="h-4 w-4 mt-0.5 text-gray-400 flex-shrink-0" />
              <span>המסמך הוסר מהמערכת</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/')}
            className="w-full btn-primary flex items-center justify-center space-x-2 space-x-reverse"
          >
            <Home className="h-5 w-5" />
            <span>חזור לדף הבית</span>
          </button>
          
          <button
            onClick={() => window.history.back()}
            className="w-full btn-secondary"
          >
            חזור לדף הקודם
          </button>
        </div>

        {/* Help Text */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            אם אתה בטוח שהקישור נכון, צור קשר עם השולח לקבלת קישור חדש
          </p>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage