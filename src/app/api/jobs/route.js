// app/api/jobs/route.js

import db from "@/config/model";
import Job from "@/config/model/Job";

import { NextResponse } from "next/server";
import { Op } from "sequelize";
// assuming you use Prisma for your database

export async function POST(request) {
  try {
    // Get the job data from the request body
    const body = await request.json();

    // Ensure all required fields are present
    const {
      username,
      title,
      description,
      price,
      category_id,
      subcategory_id,
      priceType,
      currency,
      location,
      country,
      startDate,
      endDate,
      images,
      tags,
      status,
    } = body;

    // Save the job data to the database
    const job = await db.JobPost.create({
      profileUsername: username,
      title,
      description,
      price,
      category_id,
      subcategory_id,
      priceType,
      currency,
      location,
      country,
      startDate,
      endDate,
      images,
      tags,
      status: status || "pending",
    });

    // Return success response
    return NextResponse.json({
      job,
      status: 201,
      message: "jobs created successfully",
    });
  } catch (error) {
    console.error("Error creating job:", error);
    return NextResponse.json(
      { error: "Failed to create job" },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    // Get page, limit, search term, category, subcategory, and country from query params with default values
    const { searchParams } = new URL(request.url);
    const searchTerm = searchParams.get("searchTerm") || "";
    const page = parseInt(searchParams.get("page")) || 1; // Default to page 1
    const limit = parseInt(searchParams.get("limit")) || 10; // Default to 10 items per page
    const category = searchParams.get("category") || "";
    const subcategory = searchParams.get("subcategory") || "";
    const country = searchParams.get("country") || "";

    // Calculate offset
    const offset = (page - 1) * limit;

    // Define the filtering conditions
    const whereCondition = {
      ...(searchTerm && {
        [Op.or]: [
          { title: { [Op.like]: `%${searchTerm}%` } },
          { description: { [Op.like]: `%${searchTerm}%` } },
        ],
      }),
      ...(category && { category_id: category }),
      ...(subcategory && { subcategory_id: subcategory }),
      ...(country && { country }),
    };

    // Fetch jobs with pagination and filtering
    const { rows: jobs, count: totalRecords } = await Job.findAndCountAll({
      where: whereCondition,
      offset,
      limit,
      order: [["createdAt", "DESC"]],
    });

    if (jobs.length === 0) {
      return NextResponse.json({
        message: "No jobs found",
        status: 200,
      });
    }

    return NextResponse.json({
      totalRecords,
      currentPage: page,
      totalPages: Math.ceil(totalRecords / limit),
      status: 200,
      jobs,
    });
  } catch (error) {
    console.log("Error fetching jobs:", error);
    return NextResponse.json({
      error: "Failed to fetch jobs",
      status: 500,
    });
  }
}
