import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import salaryRoutes from "./salaryRoutes";
import prisma from "./prisma";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", salaryRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
app.get("/add-sample", async (req, res) => {
  const salary = await prisma.salary.create({
    data: {
      company: "Flipkart",
      role: "Data Engineer",
      level: "L4",
      location: "Bangalore",
      experienceYears: 5,
      baseSalary: 3400000,
      bonus: 300000,
      stock: 650000,
      totalCompensation: 4350000,
      confidenceScore: 0.90,
    },
  });

  res.json(salary);
});