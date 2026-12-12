import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { calculateSaju, SajuInput } from "@/lib/saju";

export async function POST(request: NextRequest) {
  const input = await request.json() as SajuInput;
  if (!input.birthDate) return NextResponse.json({ error:"생년월일이 필요합니다." }, { status:400 });
  const calculation = calculateSaju(input);
  const userId = request.cookies.get("sajuon_session")?.value ? Number(request.cookies.get("sajuon_session")?.value) : null;
  const profile = db.prepare(`INSERT INTO saju_profiles (user_id,name,gender,birth_date,calendar,leap,birth_time,time_unknown,region,calculation_json)
    VALUES (?,?,?,?,?,?,?,?,?,?)`).run(userId,input.name,input.gender,input.birthDate,input.calendar,input.leap?1:0,input.birthTime,input.timeUnknown?1:0,input.region,JSON.stringify(calculation));
  return NextResponse.json({ profileId:profile.lastInsertRowid, calculation });
}
