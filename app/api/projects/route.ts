import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "projects.json");

export const runtime = "nodejs";

export async function GET() {
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");
  const data = fs.readFileSync(filePath, "utf-8");
  return NextResponse.json(JSON.parse(data));
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");
    const projects = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    const newProject = { _id: Date.now().toString(), ...body };
    projects.push(newProject);
    fs.writeFileSync(filePath, JSON.stringify(projects, null, 2));
    return NextResponse.json(newProject, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
