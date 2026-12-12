"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, CreditCard, Landmark } from "lucide-react";

export default function CheckoutPage(){
 const [method,setMethod]=useState("card");
 const [done,setDone]=useState(false);
 const [order,setOrder]=useState("");
 const pay=async()=>{
  const no=`SJ-${Date.now().toString().slice(-8)}`;
  let orderNo=no;
  try {
   const response=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({productId:1,method,payerName:"테스트 입금자"})});
   const data=await response.json();
   orderNo=data.orderNo||no;
  } catch {}
  setOrder(orderNo);
  if(method==="bank") localStorage.setItem("sajuon-bank-order",orderNo);
  else localStorage.setItem("sajuon-payment-status","test_paid");
  setDone(true);
 };
 return <main><header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link><Link href="/analysis/result" className="btn btn-ghost"><ArrowLeft size={15}/> 분석으로</Link></div></header>
 <div className="page-head"><div className="container"><div className="eyebrow">CHECKOUT</div><h1>결제하기</h1></div></div>
 <section className="container"><div className="card form-card" style={{maxWidth:720}}>
 {done ? <div style={{textAlign:"center",padding:"20px 0"}}><div className="mini-icon" style={{margin:"0 auto 18px"}}><Check/></div><h2 className="serif">{method==="bank"?"입금 확인 대기 중입니다":"테스트 결제가 완료되었습니다"}</h2><p className="muted">주문번호 <strong className="gold">{order}</strong></p>{method==="bank"?<p className="muted" style={{fontSize:13}}>실제 입금 확인은 관리자 승인 후 진행됩니다. 자동 입금 확인은 제공하지 않습니다.</p>:<p className="muted" style={{fontSize:13}}>실제 결제는 연동 전 테스트 모드로만 처리됩니다.</p>}<Link href="/analysis/result" className="btn btn-primary" style={{marginTop:12}}>리포트로 돌아가기</Link></div> :
 <>
 <h2 className="serif" style={{fontSize:24,margin:"0 0 20px"}}>상품 확인</h2>
 <div className="card" style={{padding:18,display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}><div><strong>정밀 사주 심층 분석</strong><div className="muted" style={{fontSize:13,marginTop:5}}>대운·세운·십성 포함 상세 해석</div></div><strong className="gold">29,000원</strong></div>
 <h3 style={{fontSize:15}}>결제 방법</h3><div className="choice-row" style={{gridTemplateColumns:"1fr 1fr",marginBottom:20}}><button className={`choice ${method==="card"?"active":""}`} onClick={()=>setMethod("card")}><CreditCard size={15} style={{marginRight:6}}/> 카드 · 테스트</button><button className={`choice ${method==="bank"?"active":""}`} onClick={()=>setMethod("bank")}><Landmark size={15} style={{marginRight:6}}/> 계좌이체</button></div>
 {method==="bank" && <div className="field" style={{marginBottom:16}}><label>입금자명</label><input placeholder="입금자명을 입력해 주세요"/></div>}
 {method==="bank" && <div className="card" style={{padding:16,marginBottom:18,fontSize:13,lineHeight:1.8}}><strong>사주온 테스트 계좌 안내</strong><br/>은행명: 예시은행 · 계좌번호: 000-000-000000<br/>예금주: 사주온 운영자 <span className="muted">(실제 운영 전 교체 필요)</span></div>}
 <button className="btn btn-primary" style={{width:"100%"}} onClick={pay}>{method==="card"?"테스트 결제 완료":"입금 확인 요청"}</button>
 <p className="muted" style={{fontSize:11,textAlign:"center",marginBottom:0}}>결제 금액과 상태는 서버에서 검증되어야 실제 운영이 가능합니다.</p>
 </>}
 </div></section></main>
}
