/**
 * Utility for conditional logging that won't impact performance in production
 */

// Set this to false to disable all logging in production
const ENABLE_LOGS_IN_PRODUCTION = false;

// Define log levels
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

/**
 * Logger utility that only logs in development mode unless forced
 */
export const logger = {
  debug: (message: string, ...args: any[]) => {
    if (__DEV__ || ENABLE_LOGS_IN_PRODUCTION) {
      console.debug(`[DEBUG] ${message}`, ...args);
    }
  },
  
  info: (message: string, ...args: any[]) => {
    if (__DEV__ || ENABLE_LOGS_IN_PRODUCTION) {
      console.info(`[INFO] ${message}`, ...args);
    }
  },
  
  warn: (message: string, ...args: any[]) => {
    if (__DEV__ || ENABLE_LOGS_IN_PRODUCTION) {
      console.warn(`[WARN] ${message}`, ...args);
    }
  },
  
  error: (message: string, ...args: any[]) => {
    // Always log errors, but with some guards for production
    if (__DEV__) {
      console.error(`[ERROR] ${message}`, ...args);
    } else {
      // In production, limit the size of what we log to avoid performance issues
      const limitedArgs = args.map(arg => {
        if (typeof arg === 'object' && arg !== null) {
          return '[Object]'; // Don't stringify large objects in production
        }
        return arg;
      });
      console.error(`[ERROR] ${message}`, ...limitedArgs);
    }
  },
  
  // Performance logging, only in development
  perf: (message: string, ...args: any[]) => {
    if (__DEV__) {
      console.log(`[PERF] ${message}`, ...args);
    }
  }
};

export default logger;
