import { useState, useRef } from 'react'
import { Upload, FileText, Share2, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'

const UploadPage = () => {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const handleFileSelect = (selectedFile) => {
    // Validate file type
    const allowedTypes = [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword',
      'application/pdf'
    ]

    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error('רק קבצי Word (.docx, .doc) ו-PDF מותרים')
      return
    }

    // Validate file size (10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error('גודל הקובץ לא יכול להיות יותר מ-10MB')
      return
    }

    setFile(selectedFile)
    setShareUrl('')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      handleFileSelect(droppedFile)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleFileInputChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile) {
      handleFileSelect(selectedFile)
    }
  }

  const uploadFile = async () => {
    if (!file) {
      toast.error('אנא בחר קובץ להעלאה')
      return
    }

    setUploading(true)
    
    try {
      const formData = new FormData()
      formData.append('document', file)

      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      if (response.data.success) {
        setShareUrl(response.data.shareUrl)
        toast.success('הקובץ הועלה בהצלחה!')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error(error.response?.data?.error || 'שגיאה בהעלאת הקובץ')
    } finally {
      setUploading(false)
    }
  }

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      toast.success('הקישור הועתק ללוח!')
    } catch (error) {
      toast.error('שגיאה בהעתקת הקישור')
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-12 fade-in">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          מערכת חתימה דיגיטלית
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          העלה מסמך Word וקבל קישור לחתימה דיגיטלית
        </p>
        
        {/* Process Steps */}
        <div className="flex justify-center items-center space-x-4 space-x-reverse mb-8">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
              1
            </div>
            <span className="mr-2 text-gray-700">העלאת מסמך</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">
              2
            </div>
            <span className="mr-2 text-gray-500">שיתוף קישור</span>
          </div>
          <div className="w-8 h-0.5 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center text-sm font-bold">
              3
            </div>
            <span className="mr-2 text-gray-500">חתימה דיגיטלית</span>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      {!shareUrl && (
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 fade-in">
          <div
            className={`upload-area border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
              dragOver ? 'drag-over border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-blue-400'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".doc,.docx,.pdf"
              onChange={handleFileInputChange}
              className="hidden"
            />
            
            <Upload className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            
            {file ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2 space-x-reverse">
                  <FileText className="h-6 w-6 text-blue-500" />
                  <span className="text-lg font-medium text-gray-800">{file.name}</span>
                </div>
                <p className="text-gray-500">גודל: {formatFileSize(file.size)}</p>
                <div className="flex items-center justify-center space-x-2 space-x-reverse text-green-600">
                  <CheckCircle className="h-5 w-5" />
                  <span>קובץ נבחר בהצלחה</span>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-xl font-medium text-gray-700">
                  גרור קובץ לכאן או לחץ לבחירה
                </h3>
                <p className="text-gray-500">
                  נתמכים: Word (.doc, .docx) ו-PDF (עד 10MB)
                </p>
              </div>
            )}
          </div>

          {file && (
            <div className="mt-6 text-center">
              <button
                onClick={uploadFile}
                disabled={uploading}
                className="btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? (
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>מעלה קובץ...</span>
                  </div>
                ) : (
                  'העלה קובץ'
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Share URL Section */}
      {shareUrl && (
        <div className="bg-white rounded-xl shadow-lg p-8 fade-in">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center space-x-2 space-x-reverse mb-4">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-800">הקובץ הועלה בהצלחה!</h2>
            </div>
            <p className="text-gray-600 mb-6">
              שתף את הקישור הבא כדי שאנשים יוכלו לחתום על המסמך
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center space-x-2 space-x-reverse">
              <Share2 className="h-5 w-5 text-blue-500 flex-shrink-0" />
              <input
                type="text"
                value={shareUrl}
                readOnly
                className="flex-1 bg-transparent text-gray-700 text-sm font-mono focus:outline-none"
                dir="ltr"
              />
              <button
                onClick={copyShareUrl}
                className="btn-secondary text-sm px-3 py-1"
              >
                העתק
              </button>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3 space-x-reverse">
              <AlertCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">הוראות חשובות:</p>
                <ul className="space-y-1">
                  <li>• שתף את הקישור עם האנשים שצריכים לחתום</li>
                  <li>• הקישור תקף ל-24 שעות</li>
                  <li>• לאחר החתימה, המסמך יישלח אליך במייל</li>
                  <li>• ניתן לחתום רק פעם אחת על כל מסמך</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setFile(null)
                setShareUrl('')
              }}
              className="btn-secondary"
            >
              העלה מסמך נוסף
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UploadPage