import express from "express";
import { Connection, Client } from "@temporalio/client";
import { aggregateHotels } from "./workflows";
import { getHotelsFromRedis } from "./activities";

const app = express();
const PORT = 3000;

// --- Mock supplier endpoints ---
app.get("/supplierA/hotels", (req, res) => {
  const city = req.query.city as string;
  const hotels = [
    { hotelId: "a1", name: "Holtin", price: 6000, city, commissionPct: 10, supplier: "Supplier A" },
    { hotelId: "a2", name: "Radison", price: 5900, city, commissionPct: 13, supplier: "Supplier A" }
  ];
  res.json(hotels);
});

app.get("/supplierB/hotels", (req, res) => {
  const city = req.query.city as string;
  const hotels = [
    { hotelId: "b1", name: "Holtin", price: 5340, city, commissionPct: 20, supplier: "Supplier B" },
    { hotelId: "b2", name: "Hayat", price: 6100, city, commissionPct: 15, supplier: "Supplier B" }
  ];
  res.json(hotels);
});

// --- Orchestrated endpoint ---
app.get("/api/hotels", async (req, res) => {
  const city = req.query.city as string;
  const min = req.query.minPrice ? parseInt(req.query.minPrice as string) : undefined;
  const max = req.query.maxPrice ? parseInt(req.query.maxPrice as string) : undefined;

  if (!city) return res.status(400).json({ error: "city is required" });

  const connection = await Connection.connect();
  const client = new Client({ connection });

  await client.workflow.execute(aggregateHotels, {
    args: [city],
    taskQueue: "hotel-task-queue",
    workflowId: `wf-${city}-${Date.now()}`
  });

  const hotels = await getHotelsFromRedis(city, min, max);
  res.json(hotels);
});

// --- Health check ---
app.get("/health", (req, res) => {
  res.json({ status: "ok", suppliers: { A: "up", B: "up" } });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});