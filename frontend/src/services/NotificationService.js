import PushNotification from 'react-native-push-notification';
import { Platform } from 'react-native';

class NotificationService {
  constructor() {
    this.init();
  }

  init() {
    PushNotification.configure({
      // (required) Only iOS, but must be present on all platforms
      onRegister: function (token) {
        console.log('TOKEN:', token);
      },

      // (required) Called when a remote or local notification is opened or received
      onNotification: function (notification) {
        console.log('NOTIFICATION:', notification);
      },

      // IOS ONLY (optional)
      // permissions: {
      //   alert: true,
      //   badge: true,
      //   sound: true,
      // },

      // Should the initial notification be popped automatically
      // default: true
      popInitialNotification: true,

      /**
       * (optional) Whether the notification is delivered silently
       * default: false
       */
      silent: false,

      /**
       * (optional) Whether the notification is delivered to the tray
       * default: true
       */
      tray: true,

      /**
       * (optional) Whether the notification is delivered to the inbox
       * default: true
       */
      inbox: true,

      /**
       * (optional) Whether the notification is delivered to the lock screen
       * default: true
       */
      lockScreen: true,

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      notificationCenter: true,

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      smallIcon: 'ic_stat_icon',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      largeIcon: 'ic_launcher',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      bigText: 'Steps Tracker Reminder',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      subText: 'Time to take a walk!',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      color: '#556b2f',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      vibrate: true,

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      vibration: 300,

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      ongoing: false,

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      priority: 'high',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      visibility: 'public',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      importance: 'high',

      /**
       * (optional) Whether the notification is delivered to the notification center
       * default: true
       */
      allowWhileIdle: false,
    });

    // Create a channel for Android
    if (Platform.OS === 'android') {
      PushNotification.createChannel(
        {
          channelId: 'steps-tracker-channel',
          channelName: 'Steps Tracker Notifications',
          channelDescription: 'Notification channel for Steps Tracker app',
          soundName: 'default',
          importance: 'high',
          vibrate: true,
        },
        (created) => console.log(`createChannel returned '${created}'`)
      );
    }
  }

  // Schedule a local notification
  scheduleNotification({ title, message, date }) {
    PushNotification.localNotificationSchedule({
      channelId: 'steps-tracker-channel',
      title: title,
      message: message,
      date: date,
      repeatType: 'hourly', // Repeat every hour
      actions: ['Dismiss'],
    });
  }

  // Cancel all scheduled notifications
  cancelAllNotifications() {
    PushNotification.cancelAllLocalNotifications();
  }

  // Show a local notification
  showNotification({ title, message }) {
    PushNotification.localNotification({
      channelId: 'steps-tracker-channel',
      title: title,
      message: message,
    });
  }
}

export default new NotificationService();