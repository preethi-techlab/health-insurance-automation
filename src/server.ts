
import express from "express";
import { getPlansByZip } from "./plan.js";

// Create an Express application
const app = express();

// Define the port our server will use
const PORT = 3000;

// Create a simple test endpoint
app.get("/", (req, res) => {
  res.send("Health Insurance Marketplace API is running!");
});


app.get("/api/plans", (req, res) => {
  const zipCode = req.query.zip;

if (typeof zipCode !== "string" || !/^\d{5}$/.test(zipCode)) {
  return res.status(400).json({
    message: "Please enter a valid 5-digit ZIP code."
  });
}

  const plans = getPlansByZip(zipCode);

  return res.json({
    zipCode: zipCode,
    plans: plans
  });
});


// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
