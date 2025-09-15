import { proxyActivities } from "@temporalio/workflow";
import { Hotel } from "./types";

const { fetchSupplierA, fetchSupplierB, saveHotelsToRedis } = proxyActivities<{
  fetchSupplierA(city: string): Promise<Hotel[]>;
  fetchSupplierB(city: string): Promise<Hotel[]>;
  saveHotelsToRedis(city: string, hotels: Hotel[]): Promise<void>;
}>({
  startToCloseTimeout: "1 minute",
});

export async function aggregateHotels(city: string): Promise<Hotel[]> {
  const [a, b] = await Promise.all([
    fetchSupplierA(city),
    fetchSupplierB(city),
  ]);

  const merged: Record<string, Hotel> = {};

  [...a, ...b].forEach((hotel) => {
    if (!merged[hotel.name]) {
      merged[hotel.name] = hotel;
    } else if (hotel.price < merged[hotel.name].price) {
      merged[hotel.name] = hotel;
    }
  });

  const deduped = Object.values(merged);
  await saveHotelsToRedis(city, deduped);
  return deduped;
}