import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SignatureCanvas from 'react-signature-canvas'
import { FileText, Pen, Send, RotateCcw, User, Mail, AlertCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const SignaturePage = () => {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const sigPadRef = useRef(null)
  
  const [documentInfo, setDocumentInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [signing, setSigning] = useState(false)
  const [signerName, setSignerName] = useState('')
  const [hasSignature, setHasSignature] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchDocumentInfo()
  }, [sessionId])

  const fetchDocumentInfo = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`/api/document/${sessionId}`)
      
      if (response.data.success) {
        setDocumentInfo(response.data.documentInfo)
      }
    } catch (error) {
      console.error('Fetch document error:', error)
      setError(error.response?.data?.error || 'שגיאה בטעינת המסמך')
    } finally {
      setLoading(false)
    }
  }

  const handleSignatureStart = () => {
    setHasSignature(true)
  }

  const handleSignatureEnd = () => {
    if (sigPadRef.current && !sigPadRef.current.isEmpty()) {
      setHasSignature(true)
    } else {
      setHasSignature(false)
    }
  }

  const clearSignature = () => {
    if (sigPadRef.current) {
      sigPadRef.current.clear()
      setHasSignature(false)
    }
  }

  const submitSignature = async () => {
    if (!signerName.trim()) {
      toast.error('אנא הזן את שמך')
      return
    }

    if (!hasSignature || !sigPadRef.current || sigPadRef.current.isEmpty()) {
      toast.error('אנא חתום במסגרת החתימה')
      return
    }

    setSigning(true)

    try {
      const signatureData = sigPadRef.current.toDataURL()
      
      const response = await axios.post(`/api/sign/${sessionId}`, {
        signature: signatureData,
        signerName: signerName.trim()
      })

      if (response.data.success) {
        toast.success('המסמך נחתם בהצלחה!')
        navigate('/success')
      }
    } catch (error) {
      console.error('Sign document error:', error)
      toast.error(error.response?.data?.error || 'שגיאה בחתימת המסמך')
    } finally {
      setSigning(false)
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">טוען מסמך...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">שגיאה</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.href = '/'}
            className="btn-primary"
          >
            חזור לדף הבית
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-8 fade-in">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          חתימה דיגיטלית
        </h1>
        <p className="text-gray-600">
          חתום על המסמך הבא באופן דיגיטלי
        </p>
      </div>

      {/* Document Info */}
      {documentInfo && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 fade-in">
          <div className="flex items-center space-x-4 space-x-reverse">
            <FileText className="h-8 w-8 text-blue-500" />
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-800">{documentInfo.name}</h3>
              <p className="text-gray-500">גודל: {formatFileSize(documentInfo.size)}</p>
            </div>
          </div>
        </div>
      )}

      {/* Signature Form */}
      <div className="bg-white rounded-xl shadow-lg p-8 fade-in">
        {/* Personal Information */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center space-x-2 space-x-reverse">
            <User className="h-5 w-5" />
            <span>פרטים אישיים</span>
          </h3>
          
          <div className="max-w-md">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                שם מלא <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={signerName}
                onChange={(e) => setSignerName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 bg-white"
                placeholder="הזן את שמך המלא"
                required
              />
            </div>
          </div>
        </div>

        {/* Signature Section */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center space-x-2 space-x-reverse">
            <Pen className="h-5 w-5" />
            <span>חתימה דיגיטלית</span>
          </h3>
          
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50">
            <p className="text-sm text-gray-600 mb-4 text-center">
              חתום במסגרת הבאה באמצעות העכבר או המגע
            </p>
            
            <div className="bg-white rounded-lg shadow-inner">
              <SignatureCanvas
                ref={sigPadRef}
                canvasProps={{
                  width: 500,
                  height: 200,
                  className: 'signature-canvas w-full h-48 rounded-lg'
                }}
                onBegin={handleSignatureStart}
                onEnd={handleSignatureEnd}
              />
            </div>
            
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={clearSignature}
                className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-gray-800 transition-colors"
              >
                <RotateCcw className="h-4 w-4" />
                <span>נקה חתימה</span>
              </button>
              
              {hasSignature && (
                <div className="flex items-center space-x-2 space-x-reverse text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">חתימה מוכנה</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            onClick={submitSignature}
            disabled={signing || !signerName.trim() || !hasSignature}
            className="btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {signing ? (
              <div className="flex items-center space-x-2 space-x-reverse">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>שולח...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 space-x-reverse">
                <Send className="h-5 w-5" />
                <span>חתום ושלח</span>
              </div>
            )}
          </button>
        </div>

        {/* Information Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3 space-x-reverse">
            <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-800">
              <p className="font-medium mb-1">מידע חשוב:</p>
              <ul className="space-y-1">
                <li>• החתימה תישמר כחלק מהמסמך</li>
                <li>• המסמך החתום יישלח אוטומטית במייל</li>
                <li>• לאחר החתימה, לא ניתן לשנות את המסמך</li>
                <li>• החתימה מהווה אישור על תוכן המסמך</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignaturePage