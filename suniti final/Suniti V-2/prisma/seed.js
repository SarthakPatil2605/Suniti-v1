
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";;

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seeding...");

  // ==========================================
  // 1. CREATE EMPLOYEES
  // ==========================================

  const hashedPassword = await bcrypt.hash("Suniti@123", 10);

  const employees = await Promise.all([
    prisma.employee.upsert({
      where: { email: "admin@suniti.com" },
      update: {},
      create: {
        name: "Suniti Admin",
        email: "admin@suniti.com",
        password_hash: hashedPassword,
        role: "ADMIN",
      },
    }),

    prisma.employee.upsert({
      where: { email: "manager@suniti.com" },
      update: {},
      create: {
        name: "Rahul Sharma",
        email: "manager@suniti.com",
        password_hash: hashedPassword,
        role: "MANAGER",
      },
    }),

    prisma.employee.upsert({
      where: { email: "sales1@suniti.com" },
      update: {},
      create: {
        name: "Amit Patil",
        email: "sales1@suniti.com",
        password_hash: hashedPassword,
        role: "SALES_REP",
      },
    }),

    prisma.employee.upsert({
      where: { email: "sales2@suniti.com" },
      update: {},
      create: {
        name: "Priya Deshmukh",
        email: "sales2@suniti.com",
        password_hash: hashedPassword,
        role: "SALES_REP",
      },
    }),

    prisma.employee.upsert({
      where: { email: "sales3@suniti.com" },
      update: {},
      create: {
        name: "Karan Mehta",
        email: "sales3@suniti.com",
        password_hash: hashedPassword,
        role: "SALES_REP",
      },
    }),
  ]);

  const [admin, manager, sales1, sales2, sales3] = employees;

  console.log("✅ Employees created");

  // ==========================================
  // 2. CREATE CUSTOMERS
  // ==========================================

  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        name: "Shree Developers",
        customer_type: "EXISTING",
        tier: "PREMIUM",
        phone: "9876543210",
        billing_address: "Baner, Pune, Maharashtra",
      },
    }),

    prisma.customer.create({
      data: {
        name: "Aarav Interiors",
        customer_type: "NEW",
        tier: "INTERIOR_DESIGNER",
        phone: "9876543211",
        billing_address: "Kothrud, Pune, Maharashtra",
      },
    }),

    prisma.customer.create({
      data: {
        name: "Patil Construction",
        customer_type: "EXISTING",
        tier: "LOYAL",
        phone: "9876543212",
        billing_address: "Nashik, Maharashtra",
      },
    }),

    prisma.customer.create({
      data: {
        name: "Urban Spaces",
        customer_type: "NEW",
        tier: "INTERIOR_DESIGNER",
        phone: "9876543213",
        billing_address: "Wakad, Pune, Maharashtra",
      },
    }),

    prisma.customer.create({
      data: {
        name: "Royal Residency",
        customer_type: "NEW",
        tier: "PREMIUM",
        phone: "9876543214",
        billing_address: "Mumbai, Maharashtra",
      },
    }),

    prisma.customer.create({
      data: {
        name: "Classic Builders",
        customer_type: "EXISTING",
        tier: "LOYAL",
        phone: "9876543215",
        billing_address: "Aurangabad, Maharashtra",
      },
    }),
  ]);

  console.log("✅ Customers created");

  // ==========================================
  // 3. CREATE OPPORTUNITIES
  // ==========================================

  const opportunityData = [
    {
      customer_id: customers[0].customer_id,
      employee_id: sales1.employee_id,
      project_title: "Premium Residential Fire Doors",
      location_name: "Baner, Pune",
      lead_temperature: "HOT",
      deal_status: "PIPELINE",
      project_phase: "PROCESSING",
    },
    {
      customer_id: customers[1].customer_id,
      employee_id: sales2.employee_id,
      project_title: "Interior Designer Office Project",
      location_name: "Kothrud, Pune",
      lead_temperature: "WARM",
      deal_status: "PIPELINE",
      project_phase: "TALKING",
    },
    {
      customer_id: customers[2].customer_id,
      employee_id: sales1.employee_id,
      project_title: "Commercial Building Fire Doors",
      location_name: "Nashik",
      lead_temperature: "HOT",
      deal_status: "CLOSED_WON",
      project_phase: "DEAL_CLOSED",
    },
    {
      customer_id: customers[3].customer_id,
      employee_id: sales3.employee_id,
      project_title: "Luxury Apartment Fire Doors",
      location_name: "Wakad, Pune",
      lead_temperature: "COLD",
      deal_status: "PIPELINE",
      project_phase: "TALKING",
    },
    {
      customer_id: customers[4].customer_id,
      employee_id: sales2.employee_id,
      project_title: "Hotel Fire Safety Door Project",
      location_name: "Mumbai",
      lead_temperature: "HOT",
      deal_status: "CLOSED_WON",
      project_phase: "DEAL_CLOSED",
    },
    {
      customer_id: customers[5].customer_id,
      employee_id: sales3.employee_id,
      project_title: "Builder Residential Project",
      location_name: "Aurangabad",
      lead_temperature: "WARM",
      deal_status: "CLOSED_LOST",
      project_phase: "TALKING",
      closure_reason: "Customer selected another supplier.",
    },
  ];

  const opportunities = [];

  for (const data of opportunityData) {
    const opportunity = await prisma.opportunity.create({
      data: {
        ...data,
        is_completed: false,
      },
    });

    opportunities.push(opportunity);
  }

  console.log("✅ Opportunities created");

  // ==========================================
  // 4. CREATE LEAD NOTES / FOLLOW-UPS
  // ==========================================

  const notes = [
    {
      opportunity_id: opportunities[0].opportunity_id,
      employee_id: sales1.employee_id,
      conclusion_notes:
        "Initial discussion completed. Customer requested quotation for 25 fire doors.",
      next_call_date: new Date("2026-12-10T10:00:00"),
    },
    {
      opportunity_id: opportunities[0].opportunity_id,
      employee_id: sales1.employee_id,
      conclusion_notes:
        "Quotation shared. Waiting for customer confirmation.",
      next_call_date: new Date("2026-12-12T11:00:00"),
    },
    {
      opportunity_id: opportunities[1].opportunity_id,
      employee_id: sales2.employee_id,
      conclusion_notes:
        "Discussed project requirements and approximate door specifications.",
      next_call_date: new Date("2026-12-09T14:00:00"),
    },
    {
      opportunity_id: opportunities[2].opportunity_id,
      employee_id: sales1.employee_id,
      conclusion_notes:
        "Deal successfully closed. Customer satisfied with delivery.",
      next_call_date: null,
      is_completed: true,
      completed_at: new Date(),
      completed_by: manager.employee_id,
    },
    {
      opportunity_id: opportunities[3].opportunity_id,
      employee_id: sales3.employee_id,
      conclusion_notes:
        "Customer is currently comparing quotations from different vendors.",
      next_call_date: new Date("2026-12-15T12:00:00"),
    },
    {
      opportunity_id: opportunities[4].opportunity_id,
      employee_id: sales2.employee_id,
      conclusion_notes:
        "Order confirmed. Project successfully converted.",
      next_call_date: null,
      is_completed: true,
      completed_at: new Date(),
      completed_by: manager.employee_id,
    },
    {
      opportunity_id: opportunities[5].opportunity_id,
      employee_id: sales3.employee_id,
      conclusion_notes:
        "Customer finalized another supplier.",
      next_call_date: null,
      is_completed: true,
      completed_at: new Date(),
      completed_by: sales3.employee_id,
    },
  ];

  await prisma.leadNote.createMany({
    data: notes.map((note) => ({
      ...note,
      is_completed: note.is_completed ?? false,
    })),
  });

  console.log("✅ Lead notes created");

  console.log("\n🎉 Database seeding completed successfully!");
}

main()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
