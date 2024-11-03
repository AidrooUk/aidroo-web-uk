import { NextResponse } from "next/server";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "./utils/jwt";

export async function middleware(request) {
  const path = request.nextUrl.pathname;

  // Redirect if the URL contains any uppercase letters
  if (/[A-Z]/.test(path)) {
    const lowercasedUrl = request.nextUrl.clone();
    lowercasedUrl.pathname = path.toLowerCase();
    return NextResponse.redirect(lowercasedUrl);
  }

  // Retrieve tokens from cookies
  const accessToken = request.cookies.get("accessToken")?.value || "";
  const refreshToken = request.cookies.get("refreshToken")?.value || "";
  let decodedToken = null;

  if (accessToken) {
    try {
      // Verify the access token
      decodedToken = await verifyAccessToken(accessToken);
    } catch (error) {
      console.log("Access token expired or invalid:", error);
    }
  }

  // If access token is not valid but refresh token exists
  if (!decodedToken && refreshToken) {
    try {
      // Verify the refresh token
      const decodedRefreshToken = await verifyRefreshToken(refreshToken);

      if (decodedRefreshToken) {
        // Generate new access and refresh tokens
        const newAccessToken = await generateAccessToken({
          username: decodedRefreshToken.username,
          role: decodedRefreshToken.role,
        });
        const newRefreshToken = await generateRefreshToken({
          username: decodedRefreshToken.username,
          role: decodedRefreshToken.role,
        });

        // Update the response with new tokens in cookies
        const response = NextResponse.next();

        // Set new access token
        response.cookies.set("accessToken", newAccessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 60 * 15, // 15 minutes
        });

        // Set new refresh token
        response.cookies.set("refreshToken", newRefreshToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
          maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        // Continue with the new access token
        decodedToken = await verifyAccessToken(newAccessToken);
        return response;
      }
    } catch (error) {
      console.log("Refresh token expired or invalid:", error);
    }
  }

  // Check if the user is authenticated
  if (decodedToken) {
    // If the user is authenticated and accessing a public route, redirect to /admin_dashboard
    if (path === "/") {
      return NextResponse.redirect(
        new URL("/admin_dashboard", request.nextUrl)
      );
    }
    // Allow access to protected routes if authenticated
    return NextResponse.next();
  } else {
    // If the user is not authenticated and trying to access a protected route, redirect to /
    if (
      path.startsWith("/admin_dashboard") ||
      path.startsWith("/business_profile") ||
      path.startsWith("/personal_profile")
    ) {
      return NextResponse.redirect(new URL("/", request.nextUrl));
    }
  }

  // Allow access to the public route
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/admin_dashboard/:path*",
    "/business_profile/:path*",
    "/personal_profile/:path*",
  ],
};
