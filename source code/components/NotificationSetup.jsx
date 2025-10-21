import React, { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { registerForPushNotificationsAsync, savePushToken } from '../lib/notifications';
import { useAuth } from '../contexts/AuthContext';

export default function NotificationSetup() {
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      setupNotifications();
    }
  }, [user]);

  const setupNotifications = async () => {
    try {
      const token = await registerForPushNotificationsAsync();
      if (token) {
        await savePushToken(user.id, token);
      }

      // Listen for notifications received while app is running
      const notificationListener = Notifications.addNotificationReceivedListener(notification => {
        console.log('Notification received:', notification);
      });

      // Listen for notification responses (when user taps notification)
      const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
        console.log('Notification response:', response);
        // Handle navigation based on notification data
        const { data } = response.notification.request.content;
        if (data?.conversationId) {
          // Navigate to specific chat
          // router.push(`/chat/${data.conversationId}`);
        }
      });

      return () => {
        Notifications.removeNotificationSubscription(notificationListener);
        Notifications.removeNotificationSubscription(responseListener);
      };
    } catch (error) {
      console.error('Error setting up notifications:', error);
    }
  };

  return null; // This component doesn't render anything
}