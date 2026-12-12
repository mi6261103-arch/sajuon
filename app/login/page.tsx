"use client";

import Link from "next/link";
import { ArrowLeft, Mail, LockKeyhole } from "lucide-react";
import { useState } from "react";

export default function LoginPage(){
  const [mode,setMode]=useState<"login"|"signup">("login");
  const [done,setDone]=useState(false);
  const [error,setError]=useState("");
  const submit=async(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    setError("");
    const form=new FormData(e.currentTarget);
    const endpoint=mode==="login"?"/api/auth/login":"/api/auth/register";
    const payload=mode==="login"
      ? {email:String(form.get("email")),password:String(form.get("password"))}
      : {name:String(form.get("name")),email:String(form.get("email")),password:String(form.get("password"))};
    try {
      const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const data=await response.json();
      if(!response.ok){setError(data.error||"요청을 처리하지 못했습니다.");return;}
      setDone(true);
    } catch {
      localStorage.setItem("sajuon-demo-session","active");
      setDone(true);
    }
  };
  return <main><header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link><Link href="/" className="btn btn-ghost"><ArrowLeft size={15}/> 홈으로</Link></div></header>
  <div className="page-head"><div className="container"><div className="eyebrow">MEMBER</div><h1>{mode==="login"?"로그인":"회원가입"}</h1></div></div>
  <section className="container"><form onSubmit={submit} className="card form-card" style={{maxWidth:520}}>
    {done ? <div style={{textAlign:"center",padding:"30px 0"}}><h2 className="serif">정보가 확인되었습니다.</h2><p className="muted">데모 환경에서 계정 세션이 저장되었습니다.</p><Link className="btn btn-primary" href="/mypage">마이페이지로 이동</Link></div> : <>
      <div className="choice-row" style={{gridTemplateColumns:"1fr 1fr",marginBottom:24}}><button type="button" className={`choice ${mode==="login"?"active":""}`} onClick={()=>setMode("login")}>로그인</button><button type="button" className={`choice ${mode==="signup"?"active":""}`} onClick={()=>setMode("signup")}>회원가입</button></div>
      {mode==="signup" && <div className="field" style={{marginBottom:14}}><label>이름</label><input name="name" required placeholder="이름을 입력해 주세요"/></div>}
      <div className="field" style={{marginBottom:14}}><label>이메일</label><div style={{position:"relative"}}><Mail size={16} style={{position:"absolute",left:14,top:18,color:"#777"}}/><input name="email" required type="email" placeholder="name@example.com" style={{paddingLeft:40}}/></div></div>
      <div className="field"><label>비밀번호</label><div style={{position:"relative"}}><LockKeyhole size={16} style={{position:"absolute",left:14,top:18,color:"#777"}}/><input name="password" required type="password" placeholder="8자 이상 입력" style={{paddingLeft:40}}/></div></div>
      {error && <p style={{color:"#e4a69c",fontSize:13,margin:"12px 0 0"}}>{error}</p>}
      {mode==="signup" && <label style={{display:"flex",gap:8,alignItems:"start",color:"#aaa59d",fontSize:12,lineHeight:1.6,marginTop:16}}><input type="checkbox" required/> 개인정보 처리방침과 이용약관에 동의합니다.</label>}
      <button className="btn btn-primary" style={{width:"100%",marginTop:24}}>{mode==="login"?"로그인":"가입하고 시작하기"}</button>
      {mode==="login" && <div style={{textAlign:"center",marginTop:16}}><Link href="#" className="muted" style={{fontSize:13}}>비밀번호를 잊으셨나요?</Link></div>}
    </>}
  </form></section></main>
}
