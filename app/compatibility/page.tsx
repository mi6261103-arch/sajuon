"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Heart } from "lucide-react";

export default function CompatibilityPage(){
 const [people,setPeople]=useState([{name:"",date:"",time:""},{name:"",date:"",time:""}]);
 const [result,setResult]=useState(false);
 const set=(i:number,key:string,value:string)=>setPeople(p=>p.map((v,n)=>n===i?{...v,[key]:value}:v));
 return <main><header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link><Link href="/" className="btn btn-ghost"><ArrowLeft size={15}/> 홈으로</Link></div></header>
 <div className="page-head"><div className="container"><div className="eyebrow">COMPATIBILITY</div><h1>궁합 분석</h1></div></div>
 <section className="container">
 {result ? <div className="result-wrap"><div className="card result-hero"><div><div className="today-chip">두 사람의 관계 분석</div><h2>서로의 중심을 이해하면<br/>갈등은 대화의 단서가 됩니다.</h2><p className="muted" style={{lineHeight:1.8}}>한 사람의 기운은 추진을 돕고 다른 사람의 기운은 조율을 돕는 구조일 수 있습니다. 궁합은 고정된 운명이 아니라 관계를 만드는 방식의 차이를 읽는 참고 자료입니다.</p></div><div className="result-score"><div><strong>82</strong><span className="muted" style={{fontSize:12}}>관계 포인트</span></div></div></div><div className="report-grid"><article className="card report-card"><h3>성격 궁합</h3><p>결정을 내리는 속도와 감정을 표현하는 방식에 차이가 있을 수 있습니다. 속도 차이를 성격의 문제가 아닌 역할의 차이로 보는 것이 관계에 유리합니다.</p></article><article className="card report-card"><h3>소통 방식</h3><p>직접적인 표현과 간접적인 신호를 다르게 해석하지 않도록, 중요한 대화는 확인 질문과 구체적인 상황 정리로 진행하세요.</p></article><article className="card report-card"><h3>갈등의 포인트</h3><p>일방이 주도하고 다른 사람이 조율하는 패턴이 반복될 수 있습니다. 역할을 고정하지 않고 상황별 책임을 나누는 방식이 필요합니다.</p></article><article className="card report-card"><h3>관계를 발전시키는 방법</h3><p>서로의 결론보다 판단 근거를 먼저 공유하고, 감정이 높아질 때는 결론을 미뤄두세요. 규칙적인 대화 시간은 관계의 안정성을 높입니다.</p></article></div></div> :
 <div className="card form-card" style={{maxWidth:820}}>
  <h2 className="serif" style={{fontSize:26,margin:"0 0 24px"}}>두 사람의 정보를 입력하세요</h2>
  <div className="field-grid">{people.map((p,i)=><div className="card" style={{padding:20}} key={i}><h3 className="serif">{i===0?"첫 번째 사람":"두 번째 사람"}</h3><div className="field" style={{marginBottom:12}}><label>이름 또는 닉네임</label><input value={p.name} onChange={e=>set(i,"name",e.target.value)} placeholder="이름"/></div><div className="field" style={{marginBottom:12}}><label>생년월일</label><input type="date" value={p.date} onChange={e=>set(i,"date",e.target.value)} /></div><div className="field"><label>태어난 시간 <span className="muted">(선택)</span></label><input type="time" value={p.time} onChange={e=>set(i,"time",e.target.value)} /></div></div>)}</div>
  <div className="form-actions"><button className="btn btn-primary" disabled={!people[0].name||!people[1].name||!people[0].date||!people[1].date} onClick={()=>setResult(true)}>궁합 결과 보기 <Heart size={16}/></button></div>
 </div>}
 </section></main>
}
