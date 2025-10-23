import dayjs from 'dayjs';
import { settings } from './env';

class LoggerModule {
  private timeNow() {
    return dayjs().format('YYYY-MM-DD HH:mm:ss');
  }
  info(message: string) {
    console.log(`[INFO] ${this.timeNow()} - ${message}`);
  }
  error(message: string | Error) {
    console.error(
      `[ERROR] ${this.timeNow()} - ${
        message instanceof Error ? message.message : message
      }`
    );
  }
  debug(message: string) {
    if (settings.isProd) return;
    console.debug(`[DEBUG] ${this.timeNow()} - ${message}`);
  }
}

export const logger = new LoggerModule();
