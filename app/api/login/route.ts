import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import bcryptjs from "bcryptjs";

export async function POST(request: Request) {
  const body = await request.json();
  const filePath = path.join(process.cwd(), "data", "users.json");
  
  try {
    // Read users from file
    const data = await fs.readFile(filePath, "utf-8");
    const users = JSON.parse(data);

    // Find user with matching email
    const user = users.find((u: any) => u.email === body.email);
    
    if (user && await bcryptjs.compare(body.password, user.password)) {
      // Password matches; return user without password
      const { password, ...safeUser } = user;
      return NextResponse.json({ message: "Login successful!", user: safeUser });
    } else {
      return NextResponse.json(
        { message: "Invalid email or password" },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { message: "Error during login" },
      { status: 500 }
    );
  }
}