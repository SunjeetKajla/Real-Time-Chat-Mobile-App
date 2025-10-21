# Real-Time Chat Application Setup Instructions

## Prerequisites
- Node.js (v16 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- Supabase account
- Google Cloud Console account (for Google Auth)

## 1. Install Dependencies
```bash
npm install
```

## 2. Supabase Setup

### Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully initialized

### Run Database Setup
1. Go to your Supabase dashboard → SQL Editor
2. Copy and paste the contents of `supabase-setup.sql`
3. Run the SQL commands to create all necessary tables and policies

### Get Supabase Credentials
1. Go to Settings → API
2. Copy your Project URL and anon/public key

## 3. Google Authentication Setup

### Create Google OAuth Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client IDs
5. Create credentials for:
   - Web application
   - iOS application (if building for iOS)
   - Android application (if building for Android)

### Configure Supabase Auth
1. In Supabase dashboard → Authentication → Providers
2. Enable Google provider
3. Add your Google OAuth client ID and secret

## 4. Configure Credentials

### Update config/credentials.js
Replace the placeholder values with your actual credentials:

```javascript
export const SUPABASE_CONFIG = {
  url: 'https://your-project-ref.supabase.co',
  anonKey: 'your-supabase-anon-key',
};

export const GOOGLE_AUTH_CONFIG = {
  iosClientId: 'your-ios-client-id',
  androidClientId: 'your-android-client-id',
  webClientId: 'your-web-client-id',
};

export const EXPO_CONFIG = {
  projectId: 'your-expo-project-id', // Get from expo.dev
};

export const SOCKET_SERVER_URL = 'http://localhost:3001'; // Optional: for Socket.io server
```

## 5. Expo Configuration

### Update app.json
1. Replace `YOUR_EAS_PROJECT_ID_HERE` with your actual EAS project ID
2. Update bundle identifiers and package names as needed

### Create Expo Account
1. Run `expo login` and create/login to your Expo account
2. Run `expo whoami` to verify login

## 6. Push Notifications Setup (Optional)

### Get Expo Project ID
1. Run `expo init` if not already done
2. Your project ID will be in the Expo dashboard

### Configure FCM (Android)
1. Create Firebase project
2. Add Android app to Firebase
3. Download `google-services.json`
4. Follow Expo push notification setup guide

## 7. Socket.io Server (Optional for Enhanced Real-time Features)

If you want to use Socket.io for enhanced real-time features, create a simple Node.js server:

```javascript
// server.js
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
  });

  socket.on('leave_room', (roomId) => {
    socket.leave(roomId);
  });

  socket.on('send_message', (message) => {
    socket.to(message.conversation_id).emit('receive_message', message);
  });

  socket.on('typing', ({ roomId, isTyping }) => {
    socket.to(roomId).emit('user_typing', {
      userId: socket.userId,
      conversationId: roomId,
      isTyping
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## 8. Run the Application

### Development
```bash
# Start Expo development server
expo start

# For specific platforms
expo start --ios
expo start --android
expo start --web
```

### Building for Production
```bash
# Build for iOS
expo build:ios

# Build for Android
expo build:android

# Or use EAS Build (recommended)
eas build --platform ios
eas build --platform android
```

## Features Implemented

✅ **Authentication**
- Email/Password signup and login
- Google OAuth integration
- Secure session management

✅ **Real-time Messaging**
- Text messages
- Image sharing
- Video sharing
- Voice messages
- Real-time delivery via Supabase Realtime

✅ **Media Sharing**
- Camera integration
- Photo gallery access
- File uploads to Supabase Storage
- Voice recording

✅ **Push Notifications**
- Expo push notifications
- Message alerts
- Background notifications

✅ **Presence & Typing Indicators**
- Online/offline status
- Typing indicators
- Read receipts

✅ **End-to-End Encryption**
- Basic message encryption
- Secure key management

✅ **Message Persistence**
- Supabase database storage
- Message history
- Pagination support

## Troubleshooting

### Common Issues

1. **Supabase Connection Issues**
   - Verify your URL and API key
   - Check if RLS policies are properly set

2. **Google Auth Not Working**
   - Ensure OAuth credentials are correctly configured
   - Check redirect URIs in Google Console

3. **Push Notifications Not Working**
   - Verify Expo project ID
   - Check device permissions
   - Test on physical device (not simulator)

4. **Media Upload Issues**
   - Check Supabase storage bucket permissions
   - Verify file size limits
   - Ensure proper CORS configuration

### Getting Help
- Check Expo documentation: https://docs.expo.dev
- Supabase documentation: https://supabase.com/docs
- React Native documentation: https://reactnative.dev

## Security Notes

- Never commit your actual credentials to version control
- Use environment variables in production
- Regularly rotate API keys and secrets
- Implement proper user input validation
- Keep dependencies updated

## Next Steps

After basic setup, consider implementing:
- Message search functionality
- Group chat management
- File sharing with previews
- Message reactions
- User blocking/reporting
- Advanced encryption
- Message forwarding
- Chat backup/export