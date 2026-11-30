
import { readFileSync } from "node:fs";
interface InsurancePlan {
  planId: string;
  zipCode: string;
  carrier: string;
  monthlyPremium: number;
  deductible: number;
  planType: string;
}

// Read our fictional insurance plan data
const fileContent = readFileSync("data/plans.json", "utf-8");

// Convert JSON text into a JavaScript object
const data = JSON.parse(fileContent);

// Function to search plans by ZIP code

export function getPlansByZip(zipCode: string): InsurancePlan[] {
  const plans: InsurancePlan[] = data.plans;

  return plans.filter(
    (plan: InsurancePlan) => plan.zipCode === zipCode
  );
}

// Search using our first test ZIP code
const results = getPlansByZip("60564");

console.log(results);
