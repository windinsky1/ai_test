import { Request, Response } from 'express';
import { RedisService } from '../services/redisService';

const redisService = RedisService.getInstance();

// Example: Cache user data
export const cacheUserData = async (userId: number, userData: any): Promise<void> => {
  try {
    const key = `user:${userId}`;
    await redisService.set(key, JSON.stringify(userData), 3600); // 1 hour expiration
  } catch (error) {
    console.error('Error caching user data:', error);
  }
};

// Example: Get cached user data
export const getCachedUser = async (userId: number): Promise<any | null> => {
  try {
    const key = `user:${userId}`;
    const cachedData = await redisService.get(key);
    return cachedData ? JSON.parse(cachedData) : null;
  } catch (error) {
    console.error('Error getting cached user:', error);
    return null;
  }
};

// Example: Clear cache for a user
export const clearUserCache = async (userId: number): Promise<void> => {
  try {
    const key = `user:${userId}`;
    await redisService.delete(key);
  } catch (error) {
    console.error('Error clearing user cache:', error);
  }
};

// Test Redis connection
export const testRedisConnection = async (req: Request, res: Response) => {
  try {
    const testKey = 'test:connection';
    const testValue = `test-${Date.now()}`;
    
    // Set a test value
    await redisService.set(testKey, testValue, 10);
    
    // Get the test value
    const retrievedValue = await redisService.get(testKey);
    
    res.json({
      success: true,
      message: 'Redis connection working',
      testValue: retrievedValue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Redis connection error',
      error: String(error)
    });
  }
};

