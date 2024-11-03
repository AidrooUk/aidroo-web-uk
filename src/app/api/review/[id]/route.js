import db from "@/config/model";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  const { id } = params; // Fetch the review ID from the URL
  const body = await request.json();
  const { verified, status, type, username } = body;

  try {
    const review = await db.Review.findByPk(id);

    // Check if review exists
    if (!review) {
      return NextResponse.json(
        { status: 404, message: "Review not found" },
        { status: 404 }
      );
    }

    // Ensure `like` and `love` fields are arrays
    if (!Array.isArray(review.like)) {
      review.like = [];
    }
    if (!Array.isArray(review.love)) {
      review.love = [];
    }

    // Update verified and status only if provided
    if (verified !== undefined) {
      review.verified = verified;
    }
    if (status !== undefined) {
      review.status = status;
    }

    // Handle likes and loves
    if (type && username) {
      if (type === "like") {
        if (!review.like.includes(username)) {
          review.like.push(username); // Add username if not already in the array
        } else {
          // Remove username if already exists
          review.like = review.like.filter((user) => user !== username);
        }
      } else if (type === "love") {
        if (!review.love.includes(username)) {
          review.love.push(username); // Add username if not already in the array
        } else {
          // Remove username if already exists
          review.love = review.love.filter((user) => user !== username);
        }
      }
    }

    // Log the changes before saving
    console.log("Before save:", {
      like: review.like,
      love: review.love,
      verified: review.verified,
      status: review.status,
    });

    await review.save(); // Save the updated review

    // Log the saved state after save
    console.log("After save:", {
      like: review.like,
      love: review.love,
      verified: review.verified,
      status: review.status,
    });

    return NextResponse.json({
      status: 200,
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    console.error(error); // Log error for debugging
    return NextResponse.json({
      status: 500,
      message: "An error occurred while updating the review.",
    });
  }
}

export async function DELETE(request, { params }) {
  const { id } = params; // Get review ID from URL params

  try {
    // Find the review by its primary key (id)
    const review = await db.Review.findByPk(id);

    // If review not found, return 404
    if (!review) {
      return NextResponse.json(
        { status: 404, message: "Review not found" },
        { status: 404 }
      );
    }

    // Delete the review
    await review.destroy();

    return NextResponse.json({
      status: 200,
      message: "Review deleted successfully",
    });
  } catch (error) {
    return NextResponse.json({
      status: 500,
      message: "An error occurred while deleting the review.",
    });
  }
}
