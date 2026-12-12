import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json();
    if (!name || !email || typeof password !== "string" || password.length < 8) {
      return NextResponse.json({ error:"이름과 유효한 이메일, 8자 이상 비밀번호가 필요합니다." }, { status:400 });
    }
    const exists = db.prepare("SELECT id FROM users WHERE email=?").get(email);
    if (exists) return NextResponse.json({ error:"이미 가입된 이메일입니다." }, { status:409 });
    const hash = await bcrypt.hash(password,10);
    const result = db.prepare("INSERT INTO users (name,email,password_hash) VALUES (?,?,?)").run(name,email,hash);
    return NextResponse.json({ id:result.lastInsertRowid, name, email });
  } catch {
    return NextResponse.json({ error:"회원가입 처리 중 오류가 발생했습니다." }, { status:500 });
  }
}
