// src/utils/decodeAndDecrypt.js
import CryptoJS from 'crypto-js';

// Constants
const DELIMITER = '1111111111111110'; // 16-bit delimiter

/**
 * Enhanced LSB decoding with optimized extraction
 */
export async function decodeAndDecrypt(imageFile, key = 'default_secret') {
  try {
    // Validate inputs
    if (!imageFile) {
      throw new Error('⚠️ No encoded image file provided');
    }

    console.log('🔄 Starting enhanced LSB decoding process...');

    // Step 1: Load image to canvas
    const { canvas, ctx } = await loadImageToCanvas(imageFile);
    
    // Step 2: Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    console.log(`📐 Encoded image: ${canvas.width}x${canvas.height}`);

    // Step 3: Enhanced LSB extraction
    const binaryMessage = extractMessageLSB(pixels);
    
    if (!binaryMessage) {
      throw new Error('🔍 No hidden message detected in this image');
    }

    console.log(`📊 Extracted binary: ${binaryMessage.length} bits`);

    // Step 4: Convert binary to string
    const extractedMessage = binaryToString(binaryMessage);
    
    // Step 5: Decrypt if key was used
    let finalMessage = extractedMessage;
    if (key && key !== 'default_secret') {
      try {
        finalMessage = decryptAES(extractedMessage, key);
        console.log('✅ Message decrypted with AES');
      } catch (decryptError) {
        throw new Error('🔐 Decryption failed - invalid key or corrupted data');
      }
    }

    console.log('✅ Enhanced LSB decoding successful!');
    return finalMessage;

  } catch (error) {
    console.error('❌ Enhanced decoding failed:', error.message);
    
    // Enhanced error messages
    if (error.message.includes('Malformed UTF-8') || error.message.includes('invalid key')) {
      throw new Error('🔐 Decryption failed — invalid key or corrupted image');
    }
    if (error.message.includes('No hidden message')) {
      throw new Error('🔍 No hidden message detected — image may not be encoded or uses different method');
    }
    
    throw error;
  }
}

/**
 * Enhanced LSB extraction algorithm
 */
function extractMessageLSB(pixels) {
  let binaryMessage = '';
  let consecutiveOnes = 0;
  let delimiterFound = false;

  for (let i = 0; i < pixels.length; i += 4) {
    // Extract from RGB channels only
    for (let channel = 0; channel < 3; channel++) {
      const bit = getLSB(pixels[i + channel]);
      binaryMessage += bit;

      // Efficient delimiter detection
      if (bit === '1') {
        consecutiveOnes++;
      } else {
        if (consecutiveOnes >= 15 && binaryMessage.endsWith(DELIMITER)) {
          delimiterFound = true;
          break;
        }
        consecutiveOnes = 0;
      }
    }
    
    if (delimiterFound) {
      // Remove delimiter from message
      binaryMessage = binaryMessage.substring(0, binaryMessage.length - DELIMITER.length);
      console.log('🎯 Delimiter found, message extraction complete');
      break;
    }

    // Progress tracking and safety limit
    if (i % 4000 === 0) {
      console.log(`🔧 Extraction progress: ${Math.round((i / pixels.length) * 100)}%`);
    }
    
    // Safety limit to prevent infinite loops
    if (binaryMessage.length > 1000000) { // ~1MB of extracted data
      console.warn('⚠️ Safety limit reached, stopping extraction');
      return null;
    }
  }

  return delimiterFound ? binaryMessage : null;
}

/**
 * Load image file to canvas
 */
async function loadImageToCanvas(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      console.log('📥 Encoded image loaded successfully');
      resolve({ canvas, ctx });
    };
    
    img.onerror = () => reject(new Error('Failed to load encoded image'));
    
    const reader = new FileReader();
    reader.onload = (e) => img.src = e.target.result;
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Get the least significant bit of a byte
 */
function getLSB(byte) {
  return (byte & 1).toString();
}

/**
 * Convert binary string to text
 */
function binaryToString(binary) {
  let text = '';
  for (let i = 0; i < binary.length; i += 8) {
    const byte = binary.substr(i, 8);
    if (byte.length === 8) {
      const charCode = parseInt(byte, 2);
      // Validate character code range
      if (charCode >= 32 && charCode <= 126 || charCode >= 128) {
        text += String.fromCharCode(charCode);
      }
    }
  }
  return text;
}

/**
 * Decrypt message using AES
 */
function decryptAES(encryptedMessage, key) {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedMessage, key);
    const originalText = decrypted.toString(CryptoJS.enc.Utf8);
    
    if (!originalText) {
      throw new Error('Malformed UTF-8 data');
    }
    
    return originalText;
  } catch (error) {
    throw new Error('AES decryption failed: ' + error.message);
  }
}