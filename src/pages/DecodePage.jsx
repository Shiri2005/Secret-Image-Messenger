import { useState } from 'react'
import DecodeForm from '../components/DecodeForm'
import ResultPreview from '../components/ResultPreview'

const DecodePage = () => {
  const [decodedMessage, setDecodedMessage] = useState(null)
  const [decodedImage, setDecodedImage] = useState(null)

  // ✅ Called when decoding finishes successfully
  const handleDecodeSuccess = (message, decodedImageBase64) => {
    setDecodedMessage(message)
    setDecodedImage(decodedImageBase64)
  }

  return (
    <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 pt-28 pb-20">
      <div className="w-full pl-250 min-w-screen mx-auto text-center">
        {/* Header */}
        <div className="mb-10 md:mb-12">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            DECODE MESSAGE
          </h1>
          <p className="text-cyan-400/60 text-base md:text-lg">
            Extract hidden messages from encoded images
          </p>
        </div>

        {/* Decode Form */}
        <div className="bg-black/40 backdrop-blur-lg rounded-2xl border border-cyan-400/30 p-6 md:p-8 neon-glow-cyan shadow-2xl">
          <DecodeForm onDecodeSuccess={handleDecodeSuccess} />
        </div>

        {/* Result Preview */}
        {decodedMessage && (
          <div className="mt-12 bg-black/30 p-6 rounded-2xl border border-cyan-400/20 shadow-xl">
            <h2 className="text-2xl font-semibold mb-4 text-cyan-400">
              Decoded Message
            </h2>
            <p className="text-cyan-300/80 text-lg whitespace-pre-wrap break-words">
              {decodedMessage}
            </p>

            {decodedImage && (
              <div className="mt-6">
                <ResultPreview encodedImage={decodedImage} showOnlyImage />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default DecodePage
