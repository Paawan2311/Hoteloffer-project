import axios from "axios";
import Redis from "ioredis";
import { Hotel } from "./types";

const redis = new Redis({ host: "redis" });

export async function fetchSupplierA(city: string): Promise<Hotel[]> {
  const res = await axios.get(`http://app:3000/supplierA/hotels?city=${city}`);
  return res.data;
}

export async function fetchSupplierB(city: string): Promise<Hotel[]> {
  const res = await axios.get(`http://app:3000/supplierB/hotels?city=${city}`);
  return res.data;
}

export async function saveHotelsToRedis(city: string, hotels: Hotel[]): Promise<void> {
  const key = `hotels:${city}`;
  await redis.del(key);

  for (const hotel of hotels) {
    const value = JSON.stringify(hotel);
    await redis.zadd(key, hotel.price, value);
  }
}

export async function getHotelsFromRedis(city: string, min?: number, max?: number): Promise<Hotel[]> {
  const key = `hotels:${city}`;
  const minScore = min ?? "-inf";
  const maxScore = max ?? "+inf";

  const hotels = await redis.zrangebyscore(key, minScore, maxScore);
  return hotels.map((h) => JSON.parse(h));
}