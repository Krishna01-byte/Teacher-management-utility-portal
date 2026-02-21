import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import bcryptjs from "bcryptjs";
export async function POST(request: Request) {
  const body = await request.json();
  const filePath = path.join(process.cwd(), "data", "users.json");
  
  try {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    let users = [];
    try {
      const data = await fs.readFile(filePath, "utf-8");
      users = JSON.parse(data);
    } catch {
      users = [];
    }

    // Check if email already exists
    if (users.some((user: any) => user.email === body.email)) {
      return NextResponse.json({ message: "Email already registered" }, { status: 400 });
    }

    // Hash password
    const salt = await bcryptjs.genSalt(10);
    const hashedPassword = await bcryptjs.hash(body.password, salt);

    // Add new user with hashed password
    const newUser = { ...body, password: hashedPassword };
    users.push(newUser);
    await fs.writeFile(filePath, JSON.stringify(users, null, 2));
    
    return NextResponse.json({ message: "Registration successful!" });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "Error during registration" },
      { status: 500 }
    );
  }
}