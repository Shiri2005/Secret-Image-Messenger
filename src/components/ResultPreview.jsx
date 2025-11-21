// src/components/ResultPreview.jsx
import { useState } from 'react'

const ResultPreview = ({ originalImage, encodedImage, onDownload }) => {
  const [originalPreview, setOriginalPreview] = useState('')
  
  // Create preview for original image
  useState(() => {
    if (originalImage) {
      const reader = new FileReader()
      reader.onload = (e) => setOriginalPreview(e.target.result)
      reader.readAsDataURL(originalImage)
    }
  }, [originalImage])

  return (
    <div className="mt-8 p-6 border border-cyberGreen/20 rounded-2xl bg-black/30 neon-glow">
      <h3 className="text-lg font-medium mb-4 text-cyberGreen">ENCODED RESULT</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Original Image */}
        <div className="text-center">
          <h4 className="text-cyberGreen/70 text-sm mb-2">ORIGINAL</h4>
          <div className="border border-cyberGreen/30 rounded-lg p-2 bg-black/50">
            {originalPreview ? (
              <img 
                src={originalPreview} 
                alt="Original" 
                className="w-full h-48 object-contain rounded"
              />
            ) : (
              <div className="h-48 flex items-center justify-center">
                <span className="text-cyberGreen/40">Loading...</span>
              </div>
            )}
          </div>
        </div>

        {/* Encoded Image */}
        <div className="text-center">
          <h4 className="text-cyberGreen/70 text-sm mb-2">ENCODED</h4>
          <div className="border border-cyberGreen/30 rounded-lg p-2 bg-black/50 neon-glow">
            <img 
              src={encodedImage} 
              alt="Encoded" 
              className="w-full h-48 object-contain rounded"
            />
          </div>
        </div>
      </div>

      {/* Download Button */}
      <button
        onClick={onDownload}
        className="w-full py-3 border border-cyberGreen rounded-lg hover:bg-cyberGreen/10 glow-hover transition-all duration-300 flex items-center justify-center space-x-2"
      >
        <span>Download Encoded Image</span>
        <span>🔒</span>
      </button>

      <p className="text-cyberGreen/40 text-xs text-center mt-3">
        The encoded image contains your hidden message and appears identical to the original
      </p>
    </div>
  )
}

export default ResultPreview