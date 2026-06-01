import { Injectable, Logger } from '@nestjs/common';

interface ExpoPushMessage {
  to: string;
  title: string;
  body: string;
  data?: Record<string, unknown>;
}

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private readonly EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';

  async sendPushNotification(pushToken: string, title: string, body: string, data?: Record<string, unknown>) {
    if (!pushToken || !pushToken.startsWith('ExponentPushToken[')) {
      this.logger.warn(`Invalid push token: ${pushToken}`);
      return;
    }

    const message: ExpoPushMessage = {
      to: pushToken,
      title,
      body,
      data,
    };

    try {
      const response = await fetch(this.EXPO_PUSH_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip, deflate',
        },
        body: JSON.stringify(message),
      });

      const result = await response.json();
      this.logger.log(`Push notification sent: ${JSON.stringify(result)}`);
      return result;
    } catch (error) {
      this.logger.error('Failed to send push notification', error);
    }
  }

  async sendBulkPushNotifications(messages: ExpoPushMessage[]) {
    try {
      const response = await fetch(this.EXPO_PUSH_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Accept-Encoding': 'gzip, deflate',
        },
        body: JSON.stringify(messages),
      });

      const result = await response.json();
      this.logger.log(`Bulk push notifications sent: ${messages.length}`);
      return result;
    } catch (error) {
      this.logger.error('Failed to send bulk push notifications', error);
    }
  }
}
