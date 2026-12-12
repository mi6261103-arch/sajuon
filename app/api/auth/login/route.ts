import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from "@/lib/db";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  const user = db.prepare("SELECT * FROM users WHERE email=?").get(email) as {id:number,name:string,email:string,password_hash:string,role:string,status:string}|undefined;
  if (!user || user.status !== "active" || !(await bcrypt.compare(password,user.password_hash))) {
    return NextResponse.json({ error:"이메일 또는 비밀번호가 올바르지 않습니다." }, { status:401 });
  }
  const response = NextResponse.json({ id:user.id,name:user.name,email:user.email,role:user.role });
  response.cookies.set("sajuon_session", String(user.id), { httpOnly:true, sameSite:"lax", path:"/", maxAge:60*60*24*7 });
  return response;
}
