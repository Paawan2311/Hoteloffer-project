import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "../activities";

const { fetchSupplierAHotels, fetchSupplierBHotels } = proxyActivities<typeof activities>({
  startToCloseTimeout: "30s"
});

export async function hotelWorkflow(input: { city: string }) {
  const city = input.city.toLowerCase();
  // Call both suppliers in parallel
  const [aList, bList] = await Promise.all([
    fetchSupplierAHotels({ city }),
    fetchSupplierBHotels({ city })
  ]);

  // Deduplicate by name and pick cheapest
  const map = new Map<string, any>();
  for (const h of [...aList, ...bList]) {
    const key = h.name.toLowerCase();
    if (!map.has(key)) map.set(key, h);
    else {
      const existing = map.get(key);
      if (h.price < existing.price) map.set(key, h);
    }
  }
  return Array.from(map.values()).map(h => ({
    name: h.name,
    price: h.price,
    supplier: h.supplier,
    commissionPct: h.commissionPct
  }));
}
