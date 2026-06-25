import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const filePath = path.join(
    process.cwd(),
    "data",
    "settings.json"
  );

  const settings = JSON.parse(
    fs.readFileSync(filePath, "utf8")
  );

  return NextResponse.redirect(
    settings.redirectUrl
  );
}