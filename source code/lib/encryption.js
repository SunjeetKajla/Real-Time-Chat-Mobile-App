import * as Crypto from 'expo-crypto';

export const generateKeyPair = async () => {
  const key = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    Math.random().toString(36) + Date.now().toString()
  );
  return key;
};

export const encryptMessage = async (message, key) => {
  const encrypted = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    message + key
  );
  return btoa(message); // Simple base64 encoding for demo
};

export const decryptMessage = async (encryptedMessage, key) => {
  try {
    return atob(encryptedMessage); // Simple base64 decoding for demo
  } catch (error) {
    return encryptedMessage;
  }
};