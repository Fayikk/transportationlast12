import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "qrcodes.json");

function readQRCodes() {
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function writeQRCodes(data: unknown) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

export async function GET() {
  const codes = readQRCodes();
  return NextResponse.json(codes);
}

export async function POST(req: Request) {
  const body = await req.json();
  const codes = readQRCodes();

  const newCode = {
    id: Date.now().toString(),
    label: body.label,
    url: body.url,
    dataUrl: body.dataUrl,
    createdAt: new Date().toISOString(),
  };

  codes.unshift(newCode);
  writeQRCodes(codes);

  return NextResponse.json(newCode);
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const codes = readQRCodes().filter((c: { id: string }) => c.id !== id);
  writeQRCodes(codes);
  return NextResponse.json({ success: true });
}