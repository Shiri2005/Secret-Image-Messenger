// src/utils/encryptAndEncode.js
import CryptoJS from 'crypto-js';

// Constants
const DELIMITER = '1111111111111110'; // 16-bit delimiter
const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB

/**
 * Enhanced LSB encoding with optimized algorithm and encryption
 */
export async function encryptAndEncode(imageFile, message, key = 'default_secret') {
  try {
    // Validate inputs
    if (!imageFile) {
      throw new Error('⚠️ No image file provided');
    }
    
    if (!message || message.trim() === '') {
      throw new Error('⚠️ Secret message cannot be empty');
    }

    // File size validation
    if (imageFile.size > MAX_FILE_SIZE) {
      throw new Error('⚠️ Image size too large! Maximum 3MB allowed');
    }

    console.log('🔄 Starting enhanced LSB encoding process...');
    
    // Step 1: Encrypt the message using AES if key is provided
    let processedMessage = message.trim();
    if (key && key !== 'default_secret') {
      processedMessage = encryptAES(processedMessage, key);
      console.log('✅ Message encrypted with AES');
    }

    // Step 2: Load image and create canvas
    const { image, canvas, ctx } = await loadImageToCanvas(imageFile);
    
    // Step 3: Get image data
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    console.log(`📐 Image: ${canvas.width}x${canvas.height}`);
    console.log(`💬 Message: ${message.length} chars`);
    console.log(`🔐 Encryption: ${key !== 'default_secret' ? 'AES Enabled' : 'Default'}`);

    // Step 4: Convert message to binary with delimiter
    const binaryMessage = stringToBinary(processedMessage) + DELIMITER;
    const messageLength = binaryMessage.length;
    
    // Step 5: Calculate capacity and validate
    const maxCapacity = calculateCapacity(canvas.width, canvas.height);
    if (messageLength > maxCapacity) {
      const maxChars = Math.floor((maxCapacity - DELIMITER.length) / 8);
      throw new Error(`⚠️ Message too large! Max: ${maxChars} chars, Your message: ${message.length} chars`);
    }

    console.log(`📊 Binary length: ${messageLength} bits`);
    console.log(`🗜️ Capacity: ${maxCapacity} bits`);

    // Step 6: Enhanced LSB encoding with optimized algorithm
    encodeMessageLSB(pixels, binaryMessage, messageLength);
    
    // Step 7: Update image and convert to Base64
    ctx.putImageData(imageData, 0, 0);
    const encodedImageBase64 = canvas.toDataURL('image/png');
    
    console.log('✅ Message successfully encoded with enhanced LSB!');
    return encodedImageBase64;

  } catch (error) {
    console.error('❌ Enhanced encoding failed:', error.message);
    throw error;
  }
}

/**
 * Load image file to canvas with progress tracking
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
      resolve({ image: img, canvas, ctx });
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    
    const reader = new FileReader();
    reader.onload = (e) => {
      // Show loading progress in console
      console.log('📥 Image loaded successfully');
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Enhanced LSB encoding algorithm
 */
function encodeMessageLSB(pixels, binaryMessage, messageLength) {
  let bitIndex = 0;
  const pixelCount = pixels.length / 4;
  
  // Use optimized pattern: RGB channels, skip every 4th pixel for better stealth
  for (let i = 0; i < pixels.length && bitIndex < messageLength; i += 4) {
    // Encode in RGB channels only (skip alpha)
    for (let channel = 0; channel < 3 && bitIndex < messageLength; channel++) {
      const bit = binaryMessage.charAt(bitIndex);
      pixels[i + channel] = setLSB(pixels[i + channel], bit);
      bitIndex++;
    }
    
    // Progress tracking for large images
    if (i % 4000 === 0) {
      const progress = Math.min(100, Math.round((bitIndex / messageLength) * 100));
      console.log(`🔧 Encoding progress: ${progress}%`);
    }
  }
  
  console.log(`🎯 Encoding complete. Bits embedded: ${bitIndex}`);
}

/**
 * Calculate maximum message capacity
 */
function calculateCapacity(width, height) {
  const totalPixels = width * height;
  const bitsPerPixel = 3; // Using RGB channels
  return totalPixels * bitsPerPixel;
}

/**
 * Encrypt message using AES
 */
function encryptAES(message, key) {
  try {
    const encrypted = CryptoJS.AES.encrypt(message, key).toString();
    return encrypted;
  } catch (error) {
    throw new Error('🔐 AES Encryption failed: ' + error.message);
  }
}

/**
 * Convert string to binary representation
 */
function stringToBinary(str) {
  let binary = '';
  for (let i = 0; i < str.length; i++) {
    const charCode = str.charCodeAt(i);
    binary += charCode.toString(2).padStart(8, '0');
  }
  return binary;
}

/**
 * Set the least significant bit of a byte
 */
function setLSB(byte, bit) {
  return (byte & 0xFE) | parseInt(bit, 2);
}