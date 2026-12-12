"use client";

import Link from "next/link";
import { ArrowRight, Compass, Heart, Home as HomeIcon, Search, Sparkles, Sun, UserRound } from "lucide-react";

const categories = [
  ["01", "나의 사주 분석", "타고난 기질과 사주팔자의 흐름을 읽습니다."],
  ["02", "연애와 인연", "관계의 성향과 인연의 흐름을 살펴봅니다."],
  ["03", "재물과 직업", "경제활동과 적성에 맞는 방향을 제안합니다."],
  ["04", "인생의 흐름", "대운과 세운으로 삶의 큰 전환점을 봅니다."],
  ["05", "건강과 생활", "오행의 균형을 바탕으로 생활 습관을 조율합니다."],
  ["06", "궁합 분석", "두 사람의 기운과 소통 방식의 차이를 분석합니다."],
];

export default function Home() {
  return (
    <main>
      <header className="nav">
        <div className="container nav-inner">
          <Link href="/" className="brand"><span className="brand-mark">命</span><span>SAJUON</span></Link>
          <nav className="nav-menu">
            <a className="nav-link" href="#today">오늘의 운세</a>
            <Link className="nav-link" href="/analysis">정통 사주</Link>
            <Link className="nav-link" href="/compatibility">궁합</Link>
            <a className="nav-link" href="#category">재물운</a>
            <a className="nav-link" href="#deep">인생 분석</a>
            <a className="nav-link" href="#support">고객센터</a>
          </nav>
          <div className="nav-actions">
            <Link href="/login" className="btn btn-ghost login">로그인</Link>
            <Link href="/login" className="btn btn-secondary">회원가입</Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <div className="eyebrow">PREMIUM DESTINY READING</div>
          <h1>당신의 운명에는<br/>이유가 있습니다.</h1>
          <p className="hero-sub">타고난 기운부터 앞으로의 흐름까지.<br/>당신만을 위한 깊이 있는 사주 분석을 시작하세요.</p>
          <div className="hero-actions">
            <Link href="/analysis" className="btn btn-primary">내 사주 분석하기 <ArrowRight size={16}/></Link>
            <a href="#today" className="btn btn-secondary"><Sun size={16}/> 오늘의 운세 확인하기</a>
          </div>
          <div className="hero-note">가입과 결제 없이 기본 사주 요약을 확인할 수 있습니다.</div>
        </div>
      </section>

      <section className="section" id="today">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow">TODAY</div><h2 className="section-title">오늘의 운세</h2></div>
            <Link href="/today" className="section-link">전체 보기 <ArrowRight size={14}/></Link>
          </div>
          <div className="today-grid">
            <article className="card today-main">
              <span className="today-chip">12월 12일 · 기지</span>
              <h3>흐름을 정리하기 좋은 날</h3>
              <p>관계를 무리하게 밀어붙이기보다 한 걸음 물러나 중심을 확인하세요. 중요한 결정은 오후가 유리합니다.</p>
            </article>
            <article className="card mini-card">
              <div className="mini-icon"><Sparkles size={18}/></div>
              <div><h3>행운의 시간</h3><p>오후 3시부터 5시 사이에는 대화와 협업의 기운이 높습니다.</p></div>
            </article>
            <article className="card mini-card">
              <div className="mini-icon"><Compass size={18}/></div>
              <div><h3>오늘의 방향</h3><p>서두르지 말고 정보를 모은 뒤 행동하면 불필요한 손실을 줄일 수 있습니다.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="category">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">READING</div><h2 className="section-title">내 삶을 읽는 여러 방식</h2></div></div>
          <div className="category-grid">
            {categories.map(([no,title,text]) => (
              <Link href="/analysis" className="card category-card" key={no}>
                <span className="category-no">{no}</span><h3>{title}</h3><p>{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section deep-section" id="deep">
        <div className="container deep-grid">
          <div className="deep-visual"><div className="orbit"><div className="orbit-inner">深 層<br/><span style={{fontSize:12,letterSpacing:"0.2em"}}>ANALYSIS</span></div></div></div>
          <div className="deep-copy">
            <div className="eyebrow">AI DEEP ANALYSIS</div>
            <h2>사주를 결과가 아닌<br/>관계와 흐름으로 읽습니다.</h2>
            <p>사주온은 계산된 팔자와 오행 데이터를 해석의 근거로 삼아, 실제 생활에서 나타날 수 있는 경향을 구체적으로 안내합니다.</p>
            <div className="feature-list">
              <div className="feature-line"><span className="feature-dot"/>사주팔자와 오행의 균형 분석</div>
              <div className="feature-line"><span className="feature-dot"/>대운·세운·월운 흐름 해석</div>
              <div className="feature-line"><span className="feature-dot"/>확정이 아닌 가능성과 활용 관점의 안내</div>
            </div>
            <Link href="/analysis" className="btn btn-primary">심층 분석 시작하기 <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">POPULAR</div><h2 className="section-title">인기 분석 서비스</h2></div></div>
          <div className="popular-grid">
            {[["정밀 사주","성향부터 인생 흐름까지","29,000원"],["연애·인연 심층","관계의 작동 방식과 전환점","19,000원"],["대운·세운 분석","앞으로 10년의 흐름","39,000원"],["궁합 심층","두 사람의 구체적 적합도","24,000원"]].map(([title,desc,price])=>(
              <Link href="/analysis" className="card popular-card" key={title}><div><Heart size={18} className="gold"/><h3>{title}</h3><p>{desc}</p></div><span className="price">{price}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer" id="support">
        <div className="container footer-grid">
          <div><div className="brand"><span className="brand-mark">命</span><span>SAJUON</span></div><p className="muted" style={{fontSize:13,lineHeight:1.8,marginTop:16}}>동양 명리학의 언어로 삶의 흐름을<br/>보다 구체적으로 이해하도록 돕습니다.</p></div>
          <div><h4>서비스</h4><Link href="/analysis">사주 분석</Link><Link href="/compatibility">궁합 분석</Link><Link href="/today">오늘의 운세</Link></div>
          <div><h4>고객지원</h4><Link href="/support">공지사항</Link><Link href="/support">문의하기</Link><Link href="/support">이용약관</Link></div>
          <div><h4>계정</h4><Link href="/login">로그인</Link><Link href="/mypage">마이페이지</Link><Link href="/admin">관리자</Link></div>
        </div>
      </footer>

      <nav className="bottom-nav">
        <Link href="/" className="active"><HomeIcon size={20}/>홈</Link>
        <a href="#today"><Sun size={20}/>오늘</a>
        <Link href="/analysis"><Search size={20}/>사주</Link>
        <Link href="/compatibility"><Heart size={20}/>궁합</Link>
        <Link href="/mypage"><UserRound size={20}/>마이</Link>
      </nav>
    </main>
  );
}
