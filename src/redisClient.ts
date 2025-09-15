import Redis from "ioredis";

let redis: Redis.Redis;

export async function initRedis(url: string) {
  redis = new Redis(url);
  await redis.ping();
  console.log("Connected to Redis:", url);
}

// Save deduplicated hotels list into a sorted set per city using price as score
export async function saveHotelsToRedis(city: string, hotels: any[]) {
  const key = `hotels:${city}`;
  // Remove existing
  await redis.del(key);
  const pipeline = redis.pipeline();
  for (const h of hotels) {
    // use JSON string as member, score as price
    pipeline.zadd(key, h.price, JSON.stringify(h));
  }
  await pipeline.exec();
}

// Query hotels between minPrice and maxPrice using ZRANGEBYSCORE
export async function queryHotelsFromRedis(city: string, minPrice?: number, maxPrice?: number) {
  const key = `hotels:${city}`;
  const min = minPrice !== undefined ? minPrice : "-inf";
  const max = maxPrice !== undefined ? maxPrice : "+inf";
  const members = await redis.zrangebyscore(key, String(min), String(max));
  return members.map((m: string) => JSON.parse(m));
}
