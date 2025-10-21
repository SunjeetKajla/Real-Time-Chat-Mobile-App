# Real-Time Chat Application

A comprehensive real-time chat application built with React Native, Expo, and Supabase featuring all modern messaging capabilities.

## 🚀 Features Implemented

### ✅ Authentication (Sign Up/Login/Logout)
- **Email/Password Authentication**: Secure signup and login with email validation
- **Google OAuth Integration**: One-tap Google sign-in for seamless authentication
- **Session Management**: Persistent login sessions with automatic token refresh
- **Secure Storage**: Credentials stored securely using Expo SecureStore

### ✅ Real-time Messaging (WebSocket/Socket.io)
- **Instant Message Delivery**: Real-time message sending and receiving via Supabase Realtime
- **Socket.io Integration**: Enhanced real-time features with custom Socket.io server support
- **Connection Management**: Automatic reconnection and connection status handling
- **Message Synchronization**: Seamless sync across multiple devices

### ✅ Media Sharing (Images/Videos/Voice Notes)
- **Image Sharing**: Camera capture and gallery selection with image compression
- **Video Sharing**: Record and share videos with preview functionality
- **Voice Messages**: Record and send voice notes with audio playback
- **File Uploads**: Secure media storage using Supabase Storage
- **Media Previews**: In-chat media previews with full-screen viewing

### ✅ Push Notifications (FCM/APNs)
- **Expo Push Notifications**: Cross-platform push notification system
- **Message Alerts**: Instant notifications for new messages
- **Background Notifications**: Receive notifications when app is closed
- **Notification Actions**: Tap to open specific conversations
- **Token Management**: Automatic push token registration and updates

### ✅ Presence/Typing Indicators and Read Receipts
- **Online Status**: Real-time user presence indicators (online/offline)
- **Typing Indicators**: Live typing status with user identification
- **Read Receipts**: Message read status and timestamps
- **Last Seen**: User last activity timestamps
- **Presence Sync**: Multi-device presence synchronization

### ✅ End-to-End Encryption (Per-room or Per-DM)
- **Message Encryption**: Basic end-to-end encryption for secure messaging
- **Key Management**: Secure key generation and storage
- **Encryption Indicators**: Visual indicators for encrypted conversations
- **Per-Conversation Keys**: Unique encryption keys for each conversation

### ✅ Message Persistence and Pagination
- **Supabase Database**: Reliable message storage with PostgreSQL
- **Message History**: Complete conversation history with timestamps
- **Pagination**: Efficient loading of message history in chunks
- **Offline Support**: Local message caching for offline viewing
- **Search Functionality**: Message search across conversations

## 🛠 Technology Stack

- **Frontend**: React Native with Expo
- **Backend**: Supabase (PostgreSQL + Realtime + Storage + Auth)
- **Real-time**: Supabase Realtime + Socket.io (optional)
- **Authentication**: Supabase Auth + Google OAuth
- **Storage**: Supabase Storage for media files
- **Notifications**: Expo Push Notifications
- **State Management**: React Context API
- **Navigation**: Expo Router (file-based routing)

## 📱 App Structure

```
app/
├── auth.jsx                 # Authentication screen
├── (tabs)/
│   ├── index.jsx           # Chats list screen
│   ├── explore.jsx         # Contacts screen
│   └── _layout.jsx         # Tab navigation layout
├── chat/
│   └── [id].jsx           # Individual chat screen
└── _layout.jsx            # Root app layout

contexts/
├── AuthContext.jsx        # Authentication state management
└── ChatContext.jsx        # Chat state management

lib/
├── supabase.js           # Supabase client configuration
├── socket.js             # Socket.io service
├── encryption.js         # End-to-end encryption utilities
└── notifications.js      # Push notification service

components/
├── MediaPicker.jsx       # Media selection component
└── NotificationSetup.jsx # Notification setup component

config/
└── credentials.js        # Configuration file for all credentials
```

## 🔧 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Credentials
Update `config/credentials.js` with your actual credentials:

```javascript
export const SUPABASE_CONFIG = {
  url: 'YOUR_SUPABASE_URL_HERE',
  anonKey: 'YOUR_SUPABASE_ANON_KEY_HERE',
};

export const GOOGLE_AUTH_CONFIG = {
  iosClientId: 'YOUR_IOS_CLIENT_ID_HERE',
  androidClientId: 'YOUR_ANDROID_CLIENT_ID_HERE',
  webClientId: 'YOUR_WEB_CLIENT_ID_HERE',
};

export const EXPO_CONFIG = {
  projectId: 'YOUR_EXPO_PROJECT_ID_HERE',
};

export const SOCKET_SERVER_URL = 'YOUR_SOCKET_SERVER_URL_HERE';
```

### 3. Supabase Setup
1. Create a Supabase project
2. Run the SQL commands from `supabase-setup.sql` in your Supabase SQL editor
3. Configure authentication providers (Google OAuth)
4. Set up storage bucket for media files

### 4. Google OAuth Setup
1. Create Google Cloud Console project
2. Enable Google+ API
3. Create OAuth 2.0 credentials for iOS, Android, and Web
4. Configure Supabase Auth with Google credentials

### 5. Run the Application
```bash
# Start development server
expo start

# Run on specific platforms
expo start --ios
expo start --android
expo start --web
```

## 📋 Credentials Checklist

Before running the app, make sure you have configured:

- [ ] **Supabase URL and API Key** - From your Supabase project settings
- [ ] **Google OAuth Credentials** - iOS, Android, and Web client IDs
- [ ] **Expo Project ID** - For push notifications
- [ ] **Socket.io Server URL** - Optional, for enhanced real-time features
- [ ] **Database Schema** - Run the provided SQL setup script
- [ ] **Storage Bucket** - Configure Supabase storage for media files
- [ ] **Authentication Providers** - Enable Google OAuth in Supabase

## 🔐 Security Features

- **Row Level Security (RLS)**: Database-level security policies
- **JWT Authentication**: Secure token-based authentication
- **Encrypted Storage**: Secure credential storage
- **Input Validation**: Comprehensive input sanitization
- **CORS Configuration**: Proper cross-origin resource sharing setup
- **Media Upload Security**: Secure file upload with type validation

## 📱 Platform Support

- **iOS**: Full native iOS support with proper permissions
- **Android**: Complete Android implementation with required permissions
- **Web**: Progressive Web App (PWA) capabilities
- **Cross-Platform**: Shared codebase with platform-specific optimizations

## 🎯 Key Features Breakdown

### Authentication System
- Secure email/password registration and login
- Google OAuth integration with one-tap sign-in
- Automatic session management and token refresh
- Secure logout with session cleanup

### Messaging System
- Real-time message delivery and synchronization
- Support for text, images, videos, and voice messages
- Message encryption for enhanced security
- Typing indicators and read receipts
- Message history with pagination

### Media Handling
- Camera integration for photo/video capture
- Gallery access for media selection
- Voice recording with audio compression
- Secure cloud storage with CDN delivery
- Media previews and full-screen viewing

### Notification System
- Cross-platform push notifications
- Background notification handling
- Custom notification actions
- Notification permission management
- Token synchronization across devices

### Real-time Features
- Live user presence indicators
- Typing status with user identification
- Message delivery confirmations
- Online/offline status tracking
- Multi-device synchronization

## 📚 Additional Resources

- [Detailed Setup Instructions](./SETUP_INSTRUCTIONS.md)
- [Supabase Database Schema](./supabase-setup.sql)
- [Expo Documentation](https://docs.expo.dev)
- [Supabase Documentation](https://supabase.com/docs)
- [React Native Documentation](https://reactnative.dev)

## 🚀 Getting Started

1. Follow the setup instructions in `SETUP_INSTRUCTIONS.md`
2. Configure all required credentials in `config/credentials.js`
3. Set up your Supabase database using `supabase-setup.sql`
4. Run `npm install` to install dependencies
5. Start the development server with `expo start`

## 💬 How to Test Chat Features

1. **Create Test Accounts**: Sign up with different email addresses (e.g., alice@test.com, bob@test.com)
2. **Find Users**: Go to "Contacts" tab and search by exact email address
3. **Start Chatting**: Tap on a user to start a conversation
4. **Test Features**: Send text, images, voice messages, and see real-time updates

### Quick Test Setup:
- Sign up with: `alice@test.com` (password: `test123`)
- Sign up with: `bob@test.com` (password: `test123`) 
- Search for each other by email to start chatting!

## 🔄 Development Workflow

1. **Development**: Use `expo start` for local development
2. **Testing**: Test on physical devices for full feature testing
3. **Building**: Use EAS Build for production builds
4. **Deployment**: Deploy to App Store and Google Play Store

The application is now ready with all the requested features implemented! 🎉