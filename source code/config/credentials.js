// Configuration file for all credentials
// Replace these placeholder values with your actual credentials

export const SUPABASE_CONFIG = {
  url: 'https://dtxvqytdkkrficnjgene.supabase.co', // e.g., 'https://your-project.supabase.co'
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0eHZxeXRka2tyZmljbmpnZW5lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5NDc5NzAsImV4cCI6MjA3MzUyMzk3MH0.HbVgakzFV7FqV0J-wNOFso_UohCO2TQQc9PHzntMsUI', // Your Supabase anon/public key
};

export const GOOGLE_AUTH_CONFIG = {
  iosClientId: 'YOUR_IOS_CLIENT_ID_HERE',
  androidClientId: 'YOUR_ANDROID_CLIENT_ID_HERE',
  webClientId: 'YOUR_WEB_CLIENT_ID_HERE',
};

export const EXPO_CONFIG = {
  projectId: 'YOUR_EXPO_PROJECT_ID_HERE', // For push notifications
};

// Socket.io server URL (if using separate server for real-time features)
export const SOCKET_SERVER_URL = 'http://localhost:8081'; // e.g., 'http://localhost:3001'