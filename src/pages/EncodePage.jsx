import { useState } from 'react'
import EncodeForm from '../components/EncodeForm'
import ResultPreview from '../components/ResultPreview'

const EncodePage = () => {
  const [encodedImage, setEncodedImage] = useState(null)
  const [originalFile, setOriginalFile] = useState(null)

  const handleEncodeSuccess = (encodedImageBase64, originalFile) => {
    setEncodedImage(encodedImageBase64)
    setOriginalFile(originalFile)
  }

  const handleDownload = () => {
    if (!encodedImage) return
    const link = document.createElement('a')
    link.href = encodedImage
    link.download = 'encoded_secret.png'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="w-full pl-250 min-w-screen mx-auto text-center">
      {/* Header */}
      <div className="mb-10 md:mb-12">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyberGreen to-cyberPurple bg-clip-text text-transparent">
          ENCODE MESSAGE
        </h1>
        <p className="text-cyberGreen/60 text-base md:text-lg">
          Hide your secrets within images using LSB steganography
        </p>
      </div>

      {/* Encode Form */}
      <div className="bg-black/40 backdrop-blur-lg rounded-2xl border border-cyberGreen/30 p-6 md:p-8 neon-glow-purple shadow-2xl">
        <EncodeForm onEncodeSuccess={handleEncodeSuccess} />
      </div>

      {/* Result Preview */}
      {encodedImage && (
        <div className="mt-12">
          <ResultPreview
            originalImage={originalFile}
            encodedImage={encodedImage}
            onDownload={handleDownload}
          />
        </div>
      )}
    </div>
  )
}

export default EncodePage
