import { Injectable } from '@nestjs/common';
import REDIS from 'ioredis';
import { envs } from 'src/config/envs';

@Injectable()
export class CacheService {

    private readonly redis = new REDIS({
    host: envs.REDIS_HOST,
    port: envs.REDIS_PORT,
  });

  async get<T>(key: string): Promise<T | null> {
    const data = await this.redis.get(key);
    if (!data) return null;
    return JSON.parse(data) as T;
  }

  async set(key: string, value: any) {
    await this.redis.set(key, JSON.stringify(value));
  }

  async delete(key: string) {
    await this.redis.del(key);
  }
}
