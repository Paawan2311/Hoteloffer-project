import { Request, Response } from "express";

// Static mock data with overlapping hotel names for meaningful comparisons
const supplierAData = [
  { hotelId: "a1", name: "Holtin", price: 6000, city: "delhi", commissionPct: 10, supplier: "Supplier A" },
  { hotelId: "a2", name: "Radison", price: 5900, city: "delhi", commissionPct: 13, supplier: "Supplier A" },
  { hotelId: "a3", name: "SunRise", price: 4500, city: "mumbai", commissionPct: 12, supplier: "Supplier A" }
];

const supplierBData = [
  { hotelId: "b1", name: "Holtin", price: 5340, city: "delhi", commissionPct: 20, supplier: "Supplier B" },
  { hotelId: "b2", name: "RoyalStay", price: 7200, city: "delhi", commissionPct: 15, supplier: "Supplier B" },
  { hotelId: "b3", name: "SunRise", price: 4300, city: "mumbai", commissionPct: 18, supplier: "Supplier B" }
];

export const supplierAHandler = (req: Request, res: Response) => {
  const city = String(req.query.city || "").toLowerCase();
  const result = supplierAData.filter(h => h.city.toLowerCase() === city);
  res.json(result);
};

export const supplierBHandler = (req: Request, res: Response) => {
  const city = String(req.query.city || "").toLowerCase();
  const result = supplierBData.filter(h => h.city.toLowerCase() === city);
  res.json(result);
};
