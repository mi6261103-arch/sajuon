"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { calculateSaju, SajuCalculation, SajuInput } from "@/lib/saju";
import { ArrowLeft, Heart, LockKeyhole, Share2 } from "lucide-react";

export default function ResultPage() {
  const [data,setData] = useState<SajuCalculation|null>(null);
  const [input,setInput] = useState<SajuInput|null>(null);

  useEffect(()=>{
    const raw=localStorage.getItem("sajuon-last-input");
    if(raw){
      try{
        const parsed=JSON.parse(raw) as SajuInput;
        setInput(parsed); setData(calculateSaju(parsed));
      }catch{}
    }
  },[]);

  if(!data || !input) return <main><header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link></div></header><div className="container" style={{padding:"100px 0"}}><h2>분석할 사주 정보가 없습니다.</h2><Link className="btn btn-primary" href="/analysis">사주 입력하기</Link></div></main>;

  return (
    <main>
      <header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link><Link href="/analysis" className="btn btn-ghost"><ArrowLeft size={15}/> 다시 입력</Link></div></header>
      <div className="page-head"><div className="container"><div className="eyebrow">FREE SAJU SUMMARY</div><h1>{input.name || "회원"}님의 사주 분석</h1></div></div>
      <section className="container result-wrap">
        <div className="card result-hero">
          <div>
            <div className="today-chip">기본 분석 · 무료</div>
            <h2>타고난 기운의 중심은 <span className="gold">{data.dominantElement}</span>입니다.</h2>
            <p className="muted" style={{lineHeight:1.8}}>{data.summary}</p>
            <div className="pillar-grid">{data.pillars.map(p=><div className="pillar" key={p.label}><span>{p.label}</span><strong>{p.stem}{p.branch}</strong></div>)}</div>
          </div>
          <div className="result-score"><div><strong>{data.dominantElement}</strong><span className="muted" style={{fontSize:12}}>주도 오행</span></div></div>
        </div>

        <div className="report-grid">
          <article className="card report-card"><h3>타고난 성향</h3><p>{data.dominantElement}의 기운은 변화에 대한 반응과 삶의 표현 방식에 영향을 줍니다. 다만 직업이나 성격을 단정하지 않으며, 환경과 경험에 따라 성향은 충분히 조율될 수 있습니다.</p></article>
          <article className="card report-card"><h3>오행 분포</h3><ul>{Object.entries(data.elements).map(([e,n])=><li key={e}>{e}의 기운 · {n}개</li>)}</ul></article>
          <article className="card report-card"><h3>성격 요약</h3><p>{data.dominantElement} 기운이 강한 흐름에서는 자신의 기준과 속도를 확인하는 일이 중요합니다. 특히 관계와 선택의 순간에는 즉각적 반응보다 이유를 정리한 뒤 움직이는 편이 유리할 수 있습니다.</p></article>
          <article className="card report-card"><h3>앞으로의 흐름</h3><ul>{data.decadeFlow.map(d=><li key={d.age}>{d.age}세 전후 · {d.ganji} · {d.theme}</li>)}</ul></article>
        </div>

        <div className="card" style={{padding:26,marginTop:14,display:"flex",justifyContent:"space-between",alignItems:"center",gap:20}}>
          <div><div className="eyebrow">PREMIUM REPORT</div><h3 className="serif" style={{fontSize:22,margin:"8px 0"}}>정밀 사주 심층 분석</h3><p className="muted" style={{margin:0,fontSize:14}}>십성·십이운성·대운·세운과 생활 적용 근거까지 확인할 수 있습니다.</p></div>
          <Link href="/checkout" className="btn btn-primary"><LockKeyhole size={15}/> 29,000원</Link>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:10,marginTop:18}}><button className="btn btn-secondary"><Heart size={15}/> 즐겨찾기</button><button className="btn btn-secondary"><Share2 size={15}/> 공유하기</button></div>
      </section>
    </main>
  );
}
