import { Platform } from 'react-native';

// Ask the user for permission to show notifications
export async function askPermission() {
  if (Platform.OS === 'web') {
    if (!('Notification' in window)) {
      return false;
    }
    const result = await window.Notification.requestPermission();
    return result === 'granted';
  }

  const Notifications = require('expo-notifications');
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Recipe reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Show a notification now
export async function sendNotification(title, body) {
  if (Platform.OS === 'web') {
    new window.Notification(title, { body: body, requireInteraction: true });
    return;
  }

  const Notifications = require('expo-notifications');
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
  await Notifications.scheduleNotificationAsync({
    content: { title: title, body: body },
    trigger: null,
  });
}
