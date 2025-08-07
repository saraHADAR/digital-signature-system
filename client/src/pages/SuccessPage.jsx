import { CheckCircle, Mail, Home, FileCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const SuccessPage = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-lg w-full text-center fade-in">
        {/* Success Icon */}
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 pulse-animation">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            חתימה הושלמה בהצלחה!
          </h1>
          <p className="text-gray-600">
            המסמך נחתם ונשלח במייל
          </p>
        </div>

        {/* Status Information */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <FileCheck className="h-5 w-5 text-green-600" />
              <span className="text-green-800">המסמך נחתם בהצלחה</span>
            </div>
            <div className="flex items-center space-x-3 space-x-reverse">
              <Mail className="h-5 w-5 text-green-600" />
              <span className="text-green-800">המסמך החתום נשלח במייל</span>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6 text-right">
          <h3 className="font-semibold text-gray-800 mb-2">מה קורה עכשיו?</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• המסמך החתום נשלח אוטומטית למייל של בעל המסמך</li>
            <li>• החתימה שלך נשמרת בצורה מאובטחת במסמך</li>
            <li>• תהליך החתימה הושלם ואין צורך בפעולות נוספות</li>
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
            onClick={() => window.close()}
            className="w-full btn-secondary"
          >
            סגור חלון
          </button>
        </div>

        {/* Footer Message */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            תודה על השימוש במערכת החתימה הדיגיטלית שלנו
          </p>
        </div>
      </div>
    </div>
  )
}

export default SuccessPage