import axios from "axios";

export async function fetchSupplierAHotels({ city }: { city: string }) {
  try {
    const res = await axios.get(`http://localhost:3000/supplierA/hotels?city=${encodeURIComponent(city)}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching Supplier A:", err.message || err);
    return [];
  }
}

export async function fetchSupplierBHotels({ city }: { city: string }) {
  try {
    const res = await axios.get(`http://localhost:3000/supplierB/hotels?city=${encodeURIComponent(city)}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching Supplier B:", err.message || err);
    return [];
  }
}
