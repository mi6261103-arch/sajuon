"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, LockKeyhole } from "lucide-react";

export default function AnalysisPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({name:"",gender:"",birthDate:"",calendar:"solar",leap:false,birthTime:"",timeUnknown:false,region:""});
  const set = (key:string, value:string|boolean) => setForm(v => ({...v,[key]:value}));

  const submit = async () => {
    localStorage.setItem("sajuon-last-input", JSON.stringify(form));
    try {
      await fetch("/api/saju",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    } catch {}
    window.location.href = "/analysis/result";
  };

  return (
    <main>
      <header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link><Link href="/" className="btn btn-ghost"><ArrowLeft size={15}/> 홈으로</Link></div></header>
      <div className="page-head"><div className="container"><div className="eyebrow">PERSONAL SAJU</div><h1>내 사주 분석하기</h1></div></div>
      <section className="container">
        <div className="card form-card">
          <div className="steps"><span className={`step ${step>=1?"active":""}`}/><span className={`step ${step>=2?"active":""}`}/><span className={`step ${step>=3?"active":""}`}/></div>
          {step===1 && <>
            <h2 className="serif" style={{margin:"0 0 24px",fontSize:26}}>기본 정보를 입력해 주세요</h2>
            <div className="field-grid">
              <div className="field"><label>이름 또는 닉네임</label><input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="예) 하늘"/></div>
              <div className="field"><label>성별</label><select value={form.gender} onChange={e=>set("gender",e.target.value)}><option value="">선택하지 않음</option><option value="female">여성</option><option value="male">남성</option></select></div>
              <div className="field full"><label>생년월일</label><input type="date" value={form.birthDate} onChange={e=>set("birthDate",e.target.value)}/></div>
              <div className="field full"><label>달력 선택</label><div className="choice-row">
                <button className={`choice ${form.calendar==="solar"?"active":""}`} onClick={()=>set("calendar","solar")}>양력</button>
                <button className={`choice ${form.calendar==="lunar"?"active":""}`} onClick={()=>set("calendar","lunar")}>음력</button>
              </div></div>
              {form.calendar==="lunar" && <div className="field full"><label>윤달 여부</label><div className="choice-row"><button className={`choice ${!form.leap?"active":""}`} onClick={()=>set("leap",false)}>평달</button><button className={`choice ${form.leap?"active":""}`} onClick={()=>set("leap",true)}>윤달</button></div></div>}
            </div>
          </>}
          {step===2 && <>
            <h2 className="serif" style={{margin:"0 0 24px",fontSize:26}}>출생 정보를 입력해 주세요</h2>
            <div className="field-grid">
              <div className="field full"><label>태어난 시간</label><input type="time" disabled={form.timeUnknown} value={form.birthTime} onChange={e=>set("birthTime",e.target.value)} /></div>
              <div className="field full"><label>출생 시간 모름</label><div className="choice-row"><button className={`choice ${!form.timeUnknown?"active":""}`} onClick={()=>set("timeUnknown",false)}>시간을 알아요</button><button className={`choice ${form.timeUnknown?"active":""}`} onClick={()=>set("timeUnknown",true)}>출생 시간을 몰라요</button></div></div>
              <div className="field full"><label>출생 지역 <span className="muted">(선택)</span></label><input value={form.region} onChange={e=>set("region",e.target.value)} placeholder="예) 서울특별시"/></div>
            </div>
          </>}
          {step===3 && <>
            <h2 className="serif" style={{margin:"0 0 12px",fontSize:26}}>분석을 시작할 준비가 되었습니다</h2>
            <p className="muted" style={{lineHeight:1.8}}>입력하신 정보는 회원의 사주 데이터로 저장되며, 공개되거나 다른 사용자에게 제공되지 않습니다.</p>
            <div className="card" style={{padding:20,marginTop:22}}>
              <div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center"}}>
                <div><div className="muted" style={{fontSize:12}}>입력 정보</div><strong>{form.name || "이름 미입력"} · {form.birthDate || "생년월일 미입력"}</strong></div>
                <CalendarDays className="gold"/>
              </div>
            </div>
            <div className="feature-list" style={{marginBottom:0}}>
              <div className="feature-line"><LockKeyhole size={14} className="gold"/> 개인정보는 계정에만 보관됩니다</div>
              <div className="feature-line"><span className="feature-dot"/> 기본 사주는 무료로 확인할 수 있습니다</div>
            </div>
          </>}
          <div className="form-actions">
            {step>1 && <button className="btn btn-secondary" onClick={()=>setStep(s=>s-1)}>이전</button>}
            {step<3 ? <button className="btn btn-primary" disabled={step===1 && (!form.name || !form.birthDate)} onClick={()=>setStep(s=>s+1)}>다음 <ArrowRight size={16}/></button> :
              <button className="btn btn-primary" onClick={submit}>사주 분석 시작하기 <ArrowRight size={16}/></button>}
          </div>
        </div>
      </section>
    </main>
  );
}
