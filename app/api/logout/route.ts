import { NextResponse } from "next/server";

export async function POST() {
  try {
    // Clear session or token if stored server-side in future
    // For now, the logout is handled client-side by clearing localStorage
    return NextResponse.json({ message: "Logout successful!" });
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { message: "Error during logout" },
      { status: 500 }
    );
  }
}
