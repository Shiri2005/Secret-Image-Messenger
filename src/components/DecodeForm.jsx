// src/components/DecodeForm.jsx
import { useState, useRef, useCallback } from 'react'
import { decodeAndDecrypt } from '../utils/decodeAndDecrypt'

const DecodeForm = () => {
  const [key, setKey] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [decodedMessage, setDecodedMessage] = useState('')
  const [isDecoding, setIsDecoding] = useState(false)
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
      if (!file.type.startsWith('image/')) {
        alert('⚠️ Please select a valid image file')
        return
      }
      
      if (file.size > 3 * 1024 * 1024) {
        alert('⚠️ File size too large! Maximum 3MB allowed.')
        return
      }
      
      setSelectedFile(file)
      setDecodedMessage('') // Clear previous result
      
      const reader = new FileReader()
      reader.onload = (e) => setPreviewUrl(e.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!selectedFile) {
      alert('⚠️ Please select an encoded image file')
      return
    }

    setIsDecoding(true)
    setDecodedMessage('') // Clear previous result
    
    try {
      const message = await decodeAndDecrypt(selectedFile, key || undefined)
      setDecodedMessage(message)
      
      // Save key to localStorage for convenience
      if (key) {
        localStorage.setItem('lastUsedKey', key)
      }
    } catch (error) {
      setDecodedMessage(`❌ ${error.message}`)
    } finally {
      setIsDecoding(false)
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
            ? 'border-cyan-400 bg-cyan-400/10 neon-glow' 
            : 'border-cyan-500 hover:neon-glow'
        }`}
      >
        <div className="text-center">
          <div className="mx-auto w-16 h-16 border-2 border-dashed border-cyan-400 rounded-full flex items-center justify-center mb-4">
            {previewUrl ? (
              <span className="text-cyan-400 text-2xl">🔍</span>
            ) : isDragOver ? (
              <span className="text-cyan-400 text-2xl">⬇️</span>
            ) : (
              <span className="text-cyan-400 text-2xl">+</span>
            )}
          </div>
          <h3 className="text-lg font-medium mb-2">
            {selectedFile ? 'Encoded Image Selected' : 'Upload Encoded Image'}
          </h3>
          <p className="text-cyan-400/60 text-sm mb-4">
            {selectedFile ? selectedFile.name : 'Drag & drop or click to select encoded image'}
          </p>
          <div className="text-cyan-400/40 text-xs">
            {selectedFile && `Size: ${(selectedFile.size / 1024 / 1024).toFixed(2)}MB`}
          </div>
        </div>
      </div>

      {/* Preview */}
      {previewUrl && (
        <div className="text-center">
          <h4 className="text-cyan-400/70 text-sm mb-2">ENCODED IMAGE</h4>
          <img 
            src={previewUrl} 
            alt="Encoded preview" 
            className="max-h-48 mx-auto rounded-lg border border-cyan-400/30"
          />
        </div>
      )}

      {/* Optional Key */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-cyan-400/80">
          DECRYPTION KEY [OPTIONAL]
        </label>
        <input
          type="password"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter decryption key if used during encoding"
          className="w-full bg-black/50 border border-cyan-400/30 rounded-lg p-4 text-cyan-400 placeholder-cyan-400/40 focus:outline-none focus:border-cyan-400 focus:neon-glow transition-all duration-300"
          style={{ caretColor: '#00fff7' }}
        />
        <p className="text-cyan-400/40 text-xs">
          {key ? '🔒 Custom key will be used' : '🔓 Default decryption will be used'}
        </p>
      </div>

      {/* Decode Button with Enhanced Progress */}
      <button
        type="submit"
        disabled={isDecoding}
        className="w-full py-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold rounded-lg glow-hover transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="relative z-10 flex items-center justify-center space-x-2">
          {isDecoding ? (
            <>
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              <span>DECODING...</span>
            </>
          ) : (
            <>
              <span>🔓</span>
              <span>DECODE MESSAGE</span>
            </>
          )}
        </span>
        {isDecoding && (
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse"></div>
        )}
      </button>

      {/* Processing Info */}
      {isDecoding && (
        <div className="text-center text-cyan-400/60 text-sm">
          <div className="animate-pulse">Extracting data with enhanced LSB algorithm...</div>
          <div className="text-xs mt-1">Scanning pixel data for hidden message</div>
        </div>
      )}

      {/* Enhanced Output Area */}
      <div className="mt-8">
        <label className="text-sm font-medium text-cyan-400/80 mb-2 block">
          DECODED MESSAGE
        </label>
        <div className="bg-black border border-cyan-400/30 rounded-lg p-4 min-h-32 terminal-scrollbar neon-glow">
          {decodedMessage ? (
            <div className={`font-mono whitespace-pre-wrap break-words ${
              decodedMessage.startsWith('❌') 
                ? 'text-red-400' 
                : 'text-cyan-400'
            }`}>
              {decodedMessage.startsWith('❌') ? (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span>⚠️</span>
                    <span className="font-bold">Decoding Failed</span>
                  </div>
                  <div className="text-sm opacity-80">{decodedMessage.substring(2)}</div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-green-400">
                    <span>✅</span>
                    <span className="font-bold">Message Successfully Decoded!</span>
                  </div>
                  <div className="border-l-2 border-cyan-400 pl-4 ml-2">
                    {decodedMessage}
                  </div>
                  <div className="text-xs text-cyan-400/60 pt-2 border-t border-cyan-400/20">
                    🔒 Message extracted using enhanced LSB steganography
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-cyan-400/60 italic h-32 flex items-center justify-center">
              {isDecoding ? (
                <div className="text-center">
                  <div className="animate-pulse">Processing...</div>
                </div>
              ) : (
                'Decrypted message will appear here...'
              )}
            </div>
          )}
        </div>
      </div>
    </form>
  )
}

export default DecodeForm