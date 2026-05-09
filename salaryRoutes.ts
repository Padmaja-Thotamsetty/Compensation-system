import express from "express";
import prisma from "./prisma";

const router = express.Router();

router.post("/ingest-salary", async (req, res) => {
  try {
    let {
      company,
      role,
      level,
      location,
      experienceYears,
      baseSalary,
      bonus,
      stock,
      confidenceScore,
    } = req.body;

    if (!company || !role || !level || !baseSalary) {
      return res.status(400).json({
        error: "Missing required fields",
      });
    }

    company = company.trim().toLowerCase();

    bonus = bonus || 0;
    stock = stock || 0;

    const totalCompensation =
      Number(baseSalary) +
      Number(bonus) +
      Number(stock);

    const salary = await prisma.salary.create({
      data: {
        company,
        role,
        level,
        location,
        experienceYears,
        baseSalary,
        bonus,
        stock,
        totalCompensation,
        confidenceScore,
      },
    });

    res.json(salary);
  } catch (error) {
    res.status(500).json({
      error: "Server Error",
    });
  }
});

router.get("/salaries", async (req, res) => {
  const salaries = await prisma.salary.findMany({
    orderBy: {
      totalCompensation: "desc",
    },
  });

  res.json(salaries);
});

router.get("/company/:company", async (req, res) => {
  const company = req.params.company
    .trim()
    .toLowerCase();

  const salaries = await prisma.salary.findMany({
    where: {
      company,
    },
  });

  const median =
    salaries.reduce(
      (acc, curr) =>
        acc + curr.totalCompensation,
      0
    ) / salaries.length;

  res.json({
    salaries,
    median,
  });
});

router.get("/compare", async (req, res) => {
  const { id1, id2 } = req.query;

  const salary1 = await prisma.salary.findUnique({
    where: {
      id: String(id1),
    },
  });

  const salary2 = await prisma.salary.findUnique({
    where: {
      id: String(id2),
    },
  });

  res.json({
    salary1,
    salary2,
  });
});

export default router;