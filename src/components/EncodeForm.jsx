// src/components/EncodeForm.jsx
import { useState, useRef, useCallback } from 'react'
import { encryptAndEncode } from '../utils/encryptAndEncode'

const EncodeForm = ({ onEncodeSuccess }) => {
  const [message, setMessage] = useState('')
  const [key, setKey] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [isEncoding, setIsEncoding] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef(null)

  // Drag and drop handlers
  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFileSelect(files[0])
    }
  }, [])

  const handleFileSelect = (file) => {
    if (file) {
      // Enhanced file validation
      if (!file.type.startsWith('image/')) {
        alert('⚠️ Please select a valid image file (PNG, JPEG, etc.)')
        return
      }
      
      // File size validation
      if (file.size > 3 * 1024 * 1024) {
        alert('⚠️ File size too large! Maximum 3MB allowed.')
        return
      }
      
      setSelectedFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => setPreviewUrl(e.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!selectedFile) {
      alert('⚠️ Please select an image file')
      return
    }
    
    if (!message.trim()) {
      alert('⚠️ Please enter a secret message')
      return
    }

    setIsEncoding(true)
    
    try {
      const encodedImage = await encryptAndEncode(selectedFile, message.trim(), key || undefined)
      onEncodeSuccess(encodedImage, selectedFile)
      
      // Save key to localStorage for convenience
      if (key) {
        localStorage.setItem('lastUsedKey', key)
      }
    } catch (error) {
      alert(error.message)
    } finally {
      setIsEncoding(false)
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  // Load last used key from localStorage
  useState(() => {
    const savedKey = localStorage.getItem('lastUsedKey')
    if (savedKey) {
      setKey(savedKey)
    }
  }, [])

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFileSelect(e.target.files[0])}
        accept="image/*"
        className="hidden"
      />

      {/* Enhanced File Upload with Drag & Drop */}
      <div 
        onClick={triggerFileInput}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
          isDragOver 
            ? 'border-cyberGreen bg-cyberGreen/10 neon-glow' 
            : 'border-green-500 hover:neon-glow'
        }`}
      >
        <div className="text-center">
          <div className="mx-auto w-16 h-16 border-2 border-dashed border-cyberGreen rounded-full flex items-center justify-center mb-4">
            {previewUrl ? (
              <span className="text-cyberGreen text-2xl">📷</span>
            ) : isDragOver ? (
              <span className="text-cyberGreen text-2xl">⬇️</span>
            ) : (
              <span className="text-cyberGreen text-2xl">+</span>
            )}
          </div>
          <h3 className="text-lg font-medium mb-2">
            {selectedFile ? 'Image Selected' : 'Upload Carrier Image'}
          </h3>
          <p className="text-cyberGreen/60 text-sm mb-4">
            {selectedFile ? selectedFile.name : 'Drag & drop or click to select (max 3MB)'}
          </p>
          <div className="text-cyberGreen/40 text-xs">
            {selectedFile && `Size: ${(selectedFile.size / 1024 / 1024).toFixed(2)}MB`}
          </div>
        </div>
      </div>

      {/* Preview */}
      {previewUrl && (
        <div className="text-center">
          <h4 className="text-cyberGreen/70 text-sm mb-2">CARRIER IMAGE PREVIEW</h4>
          <img 
            src={previewUrl} 
            alt="Preview" 
            className="max-h-48 mx-auto rounded-lg border border-cyberGreen/30"
          />
        </div>
      )}

      {/* Message Input */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-cyberGreen/80 flex justify-between">
          <span>SECRET MESSAGE *</span>
          <span className="text-cyberGreen/40 text-xs">
            {message.length} characters
          </span>
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your confidential message here..."
          className="w-full h-32 bg-black/50 border border-cyberGreen/30 rounded-lg p-4 text-cyberGreen placeholder-cyberGreen/40 focus:outline-none focus:border-cyberGreen focus:neon-glow transition-all duration-300 terminal-scrollbar"
          style={{ caretColor: '#00ffcc' }}
        />
      </div>

      {/* Optional Key */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-cyberGreen/80">
          ENCRYPTION KEY [OPTIONAL]
        </label>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter AES encryption key (leave empty for default)"
          className="w-full bg-black/50 border border-cyberGreen/30 rounded-lg p-4 text-cyberGreen placeholder-cyberGreen/40 focus:outline-none focus:border-cyberGreen focus:neon-glow transition-all duration-300"
          style={{ caretColor: '#00ffcc' }}
        />
        <p className="text-cyberGreen/40 text-xs">
          {key ? '🔒 Custom key will be used' : '🔓 Default encryption will be used'}
        </p>
      </div>

      {/* Encode Button with Enhanced Progress */}
      <button
        type="submit"
        disabled={isEncoding}
        className="w-full py-4 bg-gradient-to-r from-cyberGreen to-cyberPurple text-black font-bold rounded-lg glow-hover transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="relative z-10 flex items-center justify-center space-x-2">
          {isEncoding ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span>ENCODING...</span>
            </>
          ) : (
            <>
              <span>🔒</span>
              <span>ENCODE MESSAGE</span>
            </>
          )}
        </span>
        {isEncoding && (
          <div className="absolute inset-0 bg-gradient-to-r from-cyberGreen to-cyberPurple animate-pulse"></div>
        )}
      </button>

      {/* Processing Info */}
      {isEncoding && (
        <div className="text-center text-cyberGreen/60 text-sm">
          <div className="animate-pulse">Processing image with enhanced LSB algorithm...</div>
          <div className="text-xs mt-1">This may take a few seconds for large images</div>
        </div>
      )}
    </form>
  )
}

export default EncodeForm