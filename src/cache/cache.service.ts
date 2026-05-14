import { Injectable } from '@nestjs/common';
import REDIS from 'ioredis';
import { envs } from 'src/config/envs';
import { logger } from 'src/config/logger';
 
@Injectable()
export class CacheService {
 
  private readonly redis = new REDIS({
    host: envs.REDIS_HOST,
    port: envs.REDIS_PORT,
    maxRetriesPerRequest: 3,
    commandTimeout: 3000,
    enableOfflineQueue: false,
    lazyConnect: true,
  });
 
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await this.redis.get(key);
      if (!data) return null;
      return JSON.parse(data) as T;
    } catch (error) {
      logger.warn(`[CacheService] get falló para key "${key}": ${error.message}`);
      return null;
    }
  }
 
  async set(key: string, value: any): Promise<void> {
    try {
      await this.redis.set(key, JSON.stringify(value));
    } catch (error) {
      logger.warn(`[CacheService] set falló para key "${key}": ${error.message}`);
    }
  }
 
  async delete(key: string): Promise<void> {
    try {
      await this.redis.del(key);
    } catch (error) {
      logger.warn(`[CacheService] delete falló para key "${key}": ${error.message}`);
    }
  }
}