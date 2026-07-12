"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CARD_COUNT = 5;

type Comment = {
  id: number;
  author: string;
  text: string;
  phrase: number;
  isMine?: boolean;
};

const samplePhrases = ["사람은", "자신이 보고 싶은 것만", "본다."];

const initialComments: Comment[] = [
  {
    id: 1,
    author: "Sora",
    text: "읽을 때마다 내가 놓친 장면이 달라지는 이유 같아요.",
    phrase: 1,
  },
];

function Arrow({ direction }: { direction: "left" | "right" }) {
  return <span aria-hidden="true">{direction === "left" ? "←" : "→"}</span>;
}

function ProfileCard() {
  return (
    <div className="card-content profile-card">
      <div className="profile-mark" aria-hidden="true">
        <span>JY</span>
      </div>
      <div className="profile-copy">
        <p className="eyebrow">PRODUCT ENGINEER · TOKYO</p>
        <h2>JEON<br />YUNMIN</h2>
        <p className="profile-statement">
          제품의 아이디어를<br />실제로 만질 수 있는 경험으로 만드는 개발자
        </p>
      </div>
      <div className="tag-row" aria-label="주요 관심 영역">
        <span>Product</span><span>Frontend</span><span>Interaction</span>
      </div>
      <div className="gesture-note">
        <span>좌우로 넘기기</span><span>카드를 눌러 뒤집기</span>
      </div>
    </div>
  );
}

function ProfileBack() {
  return (
    <div className="card-content profile-back">
      <p className="eyebrow">NOW / 現在</p>
      <h2>Ideas deserve<br />to be touched.</h2>
      <p>
        화면을 만드는 데서 멈추지 않고, 사용자가 망설이는 순간과 제품이
        작동하는 방식까지 함께 설계합니다.
      </p>
      <dl className="detail-list">
        <div><dt>Focus</dt><dd>Product experience</dd></div>
        <div><dt>Craft</dt><dd>React · TypeScript</dd></div>
        <div><dt>Approach</dt><dd>Prototype → Learn → Refine</dd></div>
      </dl>
    </div>
  );
}

function JourneyCard() {
  return (
    <div className="card-content journey-card">
      <div className="journey-visual" aria-label="코드와 제품 아이디어가 교차하는 추상 그래픽">
        <div className="journey-grid" />
        <span className="journey-dot dot-one" />
        <span className="journey-dot dot-two" />
        <span className="journey-line" />
        <p>FIRST<br />BUILD</p>
      </div>
      <div className="journey-copy">
        <p className="eyebrow">01 · THE BEGINNING</p>
        <h2>만드는 사람이<br />되기로 한 순간</h2>
        <p>아이디어를 설명하는 것보다, 작동하는 화면 하나가 더 많은 대화를 만들었다.</p>
      </div>
    </div>
  );
}

function JourneyBack() {
  return (
    <div className="card-content text-back journey-back">
      <p className="eyebrow">WHY I STARTED</p>
      <h2>질문은 늘<br />“직접 만들 수 있을까?”였다.</h2>
      <div className="story-rule" />
      <p>
        처음에는 작은 불편을 해결하고 싶었습니다. 코드를 배우며 아이디어가
        인터랙션이 되고, 누군가의 일상에 닿는 과정에 매료되었습니다.
      </p>
      <p>
        그 경험은 기능을 구현하는 개발자에서, 문제와 경험을 함께 보는 제품
        엔지니어로 나아가는 출발점이 되었습니다.
      </p>
      <span className="next-thread">NEXT · 사람의 생각을 연결하는 제품</span>
    </div>
  );
}

function AnubooksVisual() {
  return (
    <div className="anubooks-ui" aria-label="아누북스 제품 화면 미리보기">
      <div className="book-bar"><span>ANU</span><span>12 / 214</span></div>
      <div className="book-page">
        <span className="book-kicker">오늘의 문장</span>
        <p>사람은 자신이<br />보고 싶은 것만 본다.</p>
        <span className="animated-underline" />
        <div className="reader-bubble"><b>Sora</b> 다른 시선을 발견했어요.</div>
      </div>
    </div>
  );
}

function AnubooksCard() {
  return (
    <div className="card-content anubooks-card">
      <div className="product-heading">
        <p className="eyebrow">02 · PRODUCT</p>
        <span className="product-year">2022</span>
      </div>
      <h2>ANUBOOKS</h2>
      <p className="product-line">책 속의 문장을 통해<br />독자들의 생각을 연결하다</p>
      <AnubooksVisual />
      <p className="product-caption">Highlight · Comment · Connect</p>
    </div>
  );
}

function AnubooksBack({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="card-content product-back">
      <div className="product-heading">
        <p className="eyebrow">ANUBOOKS · CASE NOTE</p>
        <span className="product-year">2022</span>
      </div>
      <h2>Reading becomes<br />a shared experience.</h2>
      <dl className="case-list">
        <div><dt>Purpose</dt><dd>문장을 매개로 독자의 생각 연결</dd></div>
        <div><dt>My Role</dt><dd>제품 설계 · 프론트엔드 구현</dd></div>
        <div><dt>Key Feature</dt><dd>구절 하이라이트와 맥락형 댓글</dd></div>
        <div><dt>Learning</dt><dd>작은 인터랙션이 참여의 문턱을 낮춘다</dd></div>
      </dl>
      <button className="experience-button" onClick={onOpen} data-interactive>
        <span>Experience the highlight</span><Arrow direction="right" />
      </button>
    </div>
  );
}

function MotionProduct({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className={`motion-product ${isPlaying ? "is-playing" : "is-paused"}`} aria-label="Riply Chat 제품 흐름 애니메이션">
      <div className="motion-top"><span className="motion-avatar">R</span><span>Team Launch</span><i /></div>
      <div className="message message-a"><span />이번 릴리스에서 가장 중요한 결정은?</div>
      <div className="message message-b"><span />첫 사용 30초 안에 가치를 보여주는 것.</div>
      <div className="message message-c"><span />온보딩을 한 단계 줄여볼게요.</div>
      <div className="typing"><i /><i /><i /></div>
    </div>
  );
}

function ProjectCard({ isPlaying, onToggle }: { isPlaying: boolean; onToggle: () => void }) {
  return (
    <div className="card-content riply-card">
      <div className="product-heading">
        <p className="eyebrow">03 · PRODUCT FILM</p>
        <button className="play-button" onClick={onToggle} data-interactive aria-label={isPlaying ? "제품 애니메이션 정지" : "제품 애니메이션 재생"}>
          {isPlaying ? "Ⅱ" : "▶"}
        </button>
      </div>
      <MotionProduct isPlaying={isPlaying} />
      <div className="riply-copy">
        <h2>RIPLY CHAT</h2>
        <p>대화의 흐름을 놓치지 않고<br />팀의 결정을 앞으로 움직이다.</p>
      </div>
      <div className="film-progress"><span className={isPlaying ? "running" : ""} /></div>
    </div>
  );
}

function ProjectBack() {
  return (
    <div className="card-content text-back project-detail">
      <p className="eyebrow">RIPLY CHAT · CASE NOTE</p>
      <h2>A calmer way<br />to move together.</h2>
      <dl className="large-case-list">
        <div><dt>Problem</dt><dd>빠른 대화 속에서 중요한 결정과 맥락이 쉽게 사라진다.</dd></div>
        <div><dt>My Role</dt><dd>핵심 사용자 흐름 설계와 인터랙션 프로토타이핑.</dd></div>
        <div><dt>Key Decision</dt><dd>새 기능보다 대화에서 결정까지의 단계를 먼저 줄였다.</dd></div>
      </dl>
    </div>
  );
}

function StrengthCard() {
  const strengths = [
    "사용자 경험을 실제 기능으로 구현합니다.",
    "화면을 넘어 제품 전체의 문제를 봅니다.",
    "필요한 기술 영역까지 스스로 확장합니다.",
    "복잡한 아이디어를 이해하기 쉽게 만듭니다.",
  ];
  return (
    <div className="card-content strength-card">
      <p className="eyebrow">04 · WHAT I BRING</p>
      <h2>제품을 생각하고,<br />경험으로 증명합니다.</h2>
      <ol>
        {strengths.map((strength, index) => (
          <li key={strength}><span>0{index + 1}</span><p>{strength}</p></li>
        ))}
      </ol>
      <div className="strength-footer"><span>PRODUCT</span><span>CODE</span><span>CRAFT</span></div>
    </div>
  );
}

function StrengthBack({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="card-content finale-card">
      <p className="eyebrow">THE NEXT CHAPTER</p>
      <div className="finale-copy">
        <h2>ここまでが、<br />現在の私です。</h2>
        <p>次のカードは、<br />まだ作られていません。</p>
      </div>
      <div className="contact-links" data-interactive>
        <a href="#resume" aria-label="이력서 링크 자리">Resume <Arrow direction="right" /></a>
        <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <Arrow direction="right" /></a>
        <a href="mailto:hello@example.com">Email <Arrow direction="right" /></a>
      </div>
      <button className="restart-button" onClick={onRestart} data-interactive>처음부터 다시 보기 ↺</button>
    </div>
  );
}

function ExperienceModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState<number[]>([]);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [text, setText] = useState("");
  const [complete, setComplete] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const togglePhrase = (index: number) => {
    setSelected((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
    setComplete(false);
    window.setTimeout(() => inputRef.current?.focus(), 120);
  };

  const submitComment = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim() || selected.length === 0) return;
    setComments((current) => [...current, { id: Date.now(), author: "You", text: text.trim(), phrase: selected[0], isMine: true }]);
    setText("");
    setComplete(true);
  };

  return (
    <div className="experience-overlay" role="dialog" aria-modal="true" aria-labelledby="experience-title">
      <div className="experience-shell">
        <header>
          <div><p>ANUBOOKS EXPERIENCE</p><span>문장을 탭해 생각을 남겨보세요.</span></div>
          <button onClick={onClose} aria-label="아누북스 체험 닫기">×</button>
        </header>
        <main>
          <div className="experience-book">
            <div className="chapter-label"><span>THE ART OF SEEING</span><span>p. 42</span></div>
            <h2 id="experience-title">마음에 머무는<br />구절을 선택하세요.</h2>
            <div className="phrase-picker" aria-label="샘플 문장">
              {samplePhrases.map((phrase, index) => (
                <button key={phrase} className={selected.includes(index) ? "selected" : ""} onClick={() => togglePhrase(index)} aria-pressed={selected.includes(index)}>
                  {phrase}
                </button>
              ))}
            </div>
            <p className="quote-source">니콜라스 스파크스, 『우리가 바라보는 방식』</p>
          </div>
          <aside className="comment-panel">
            <div className="comment-heading"><span>READERS&apos; NOTES</span><b>{comments.length}</b></div>
            <div className="comments">
              {comments.map((comment) => (
                <article key={comment.id} className={comment.isMine ? "mine" : ""}>
                  <div><strong>{comment.author}</strong><span>{samplePhrases[comment.phrase]}</span></div>
                  <p>{comment.text}</p>
                </article>
              ))}
            </div>
            <form onSubmit={submitComment}>
              <label htmlFor="demo-comment">{selected.length ? `“${samplePhrases[selected[0]]}”에 남길 생각` : "먼저 문장을 선택하세요"}</label>
              <div>
                <input ref={inputRef} id="demo-comment" value={text} onChange={(event) => setText(event.target.value)} disabled={!selected.length} placeholder="짧은 생각을 적어보세요" maxLength={100} />
                <button disabled={!text.trim() || !selected.length} aria-label="댓글 등록"><Arrow direction="right" /></button>
              </div>
            </form>
            {complete && <p className="completion-note" role="status">당신의 문장이 연결되었습니다.</p>}
          </aside>
        </main>
      </div>
    </div>
  );
}

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState<boolean[]>(Array(CARD_COUNT).fill(false));
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [dragX, setDragX] = useState(0);
  const dragStart = useRef<number | null>(null);
  const moved = useRef(false);

  const goTo = useCallback((index: number) => {
    setCurrent(Math.max(0, Math.min(CARD_COUNT - 1, index)));
    setDragX(0);
  }, []);

  const restart = () => {
    setFlipped(Array(CARD_COUNT).fill(false));
    goTo(0);
  };

  const flipCurrent = () => setFlipped((cards) => cards.map((value, index) => index === current ? !value : value));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (experienceOpen) {
        if (event.key === "Escape") setExperienceOpen(false);
        return;
      }
      if (event.key === "ArrowLeft") goTo(current - 1);
      if (event.key === "ArrowRight") goTo(current + 1);
      if (event.key === " " || event.key === "Enter") {
        if ((event.target as HTMLElement).tagName === "BODY") {
          event.preventDefault();
          flipCurrent();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, experienceOpen, goTo]);

  const onPointerDown = (event: React.PointerEvent) => {
    if ((event.target as HTMLElement).closest("[data-interactive], button, a, input")) return;
    dragStart.current = event.clientX;
    moved.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    if (Math.abs(distance) > 8) moved.current = true;
    setDragX(distance * 0.72);
  };

  const onPointerUp = () => {
    if (dragStart.current === null) return;
    if (dragX < -70) goTo(current + 1);
    else if (dragX > 70) goTo(current - 1);
    else {
      setDragX(0);
      if (!moved.current) flipCurrent();
    }
    dragStart.current = null;
  };

  const cards = [
    [<ProfileCard key="front" />, <ProfileBack key="back" />],
    [<JourneyCard key="front" />, <JourneyBack key="back" />],
    [<AnubooksCard key="front" />, <AnubooksBack key="back" onOpen={() => setExperienceOpen(true)} />],
    [<ProjectCard key="front" isPlaying={isPlaying} onToggle={() => setIsPlaying((value) => !value)} />, <ProjectBack key="back" />],
    [<StrengthCard key="front" />, <StrengthBack key="back" onRestart={restart} />],
  ];

  return (
    <main className={`site-shell theme-${current}`}>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={(event) => { event.preventDefault(); restart(); }}>YUNMIN.J</a>
        <div className="card-counter" aria-label={`5장 중 ${current + 1}번째 카드`}><span>0{current + 1}</span><i /><span>05</span></div>
      </header>

      <section className="deck-stage" id="top" aria-label="커리어 카드 덱">
        <div className="deck-meta" aria-hidden="true"><span>{["NOW", "BEGIN", "ANUBOOKS", "RIPLY", "NEXT"][current]}</span><b>0{current + 1}</b></div>
        <div className="card-deck" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
          {cards.map((faces, index) => {
            const offset = index - current;
            return (
              <article
                key={index}
                className={`career-card card-${index} ${flipped[index] ? "is-flipped" : ""} ${offset === 0 ? "is-current" : ""}`}
                style={{
                  transform: offset === 0
                    ? `translate3d(${dragX}px, 0, 0) rotate(${dragX / 35}deg)`
                    : `translate3d(${Math.max(-2, Math.min(2, offset)) * 18}px, ${Math.abs(offset) * 10}px, 0) scale(${1 - Math.min(Math.abs(offset), 2) * 0.035})`,
                  zIndex: CARD_COUNT - Math.abs(offset),
                  opacity: Math.abs(offset) > 2 ? 0 : 1,
                  pointerEvents: offset === 0 ? "auto" : "none",
                }}
                aria-hidden={offset !== 0}
                aria-label={`${index + 1}번째 커리어 카드, ${flipped[index] ? "뒷면" : "앞면"}`}
              >
                <div className="card-rotator">
                  <div className="card-face card-front">{faces[0]}</div>
                  <div className="card-face card-back">{faces[1]}</div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="site-controls">
        <button onClick={() => goTo(current - 1)} disabled={current === 0} aria-label="이전 카드"><Arrow direction="left" /></button>
        <button className="flip-control" onClick={flipCurrent} aria-label={flipped[current] ? "카드 앞면 보기" : "카드 뒤집기"}>
          <span className="flip-symbol" aria-hidden="true">↻</span><span>{flipped[current] ? "FRONT" : "FLIP"}</span>
        </button>
        <button onClick={() => goTo(current + 1)} disabled={current === CARD_COUNT - 1} aria-label="다음 카드"><Arrow direction="right" /></button>
        <div className="timeline" aria-label={`진행률 ${current + 1}/${CARD_COUNT}`}>
          {Array.from({ length: CARD_COUNT }).map((_, index) => <button key={index} className={index === current ? "active" : ""} onClick={() => goTo(index)} aria-label={`${index + 1}번째 카드로 이동`} />)}
        </div>
      </footer>

      <p className="desktop-hint">DRAG · TAP · EXPLORE</p>
      {experienceOpen && <ExperienceModal onClose={() => setExperienceOpen(false)} />}
    </main>
  );
}
