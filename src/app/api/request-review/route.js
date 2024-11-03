import RequestReview from "@/config/model/rewuestReview";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    // Calculate offset based on the page and pageSize
    const offset = (page - 1) * limit;

    // Retrieve paginated request reviews and count total records
    const { rows: requestReviews, count: totalRecord } =
      await RequestReview.findAndCountAll({
        limit,
        offset,
      });

    // Calculate total pages
    const totalPages = Math.ceil(totalRecord / limit);

    // Respond with paginated data
    return NextResponse.json({
      status: 200,
      message: "Request reviews retrieved successfully.",
      pagination: {
        totalRecords: totalRecord,
        totalPages,
        currentPage: page,
        limit,
      },
      data: requestReviews,
    });
  } catch (err) {
    // Handle errors in the try-catch block
    return NextResponse.json({
      status: 400,
      message: err.message,
    });
  }
}
