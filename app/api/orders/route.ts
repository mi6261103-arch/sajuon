import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(request: NextRequest) {
  const { productId=1, method="card", payerName="" } = await request.json();
  const product = db.prepare("SELECT * FROM products WHERE id=? AND active=1").get(productId) as {id:number,name:string,price:number}|undefined;
  if (!product) return NextResponse.json({ error:"유효한 상품을 찾을 수 없습니다." }, { status:404 });
  if (!["card","bank"].includes(method)) return NextResponse.json({ error:"지원하지 않는 결제 방법입니다." }, { status:400 });
  const userIdValue = request.cookies.get("sajuon_session")?.value;
  const userId = userIdValue ? Number(userIdValue) : null;
  const orderNo = `SJ-${Date.now().toString().slice(-10)}`;
  const status = method==="bank" ? "pending_deposit" : "test_paid";
  const result = db.prepare("INSERT INTO orders (user_id,product_id,order_no,amount,method,status,payer_name) VALUES (?,?,?,?,?,?,?)")
    .run(userId,product.id,orderNo,product.price,method,status,payerName);
  db.prepare("INSERT INTO payments (order_id,provider,status,amount) VALUES (?,?,?,?)").run(result.lastInsertRowid,method==="bank"?"bank_transfer":"test",status,product.price);
  return NextResponse.json({ orderNo, amount:product.price, status });
}
