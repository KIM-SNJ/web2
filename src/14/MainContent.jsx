import { useContext, useState } from "react";
import ThemeContext from "./ThemeContext";
import "./MainContent.css";

const CATEGORIES = ["전체", "슬러그캣", "생태계", "지역", "아이템"];

const ARTICLES = [
    {
        id: 1,
        category: "슬러그캣",
        title: "생존자 (The Survivor)",
        summary: "균형 잡힌 기동력과 식량 요구량을 가진 기본 플레이어블 캐릭터. 대부분의 지역과 생태계를 익히기에 적합하다.",
        updated: "2026-11-26"
    },
    {
        id: 2,
        category: "슬러그캣",
        title: "사냥꾼 (The Hunter)",
        summary: "높은 창 공격력과 빠른 이동 속도를 지녔으며 등에 창을 하나 더 보관할 수 있다. 육식 중심의 식단을 요구한다.",
        updated: "2026-11-25"
    },
    {
        id: 3,
        category: "생태계",
        title: "도마뱀 (Lizards)",
        summary: "색상별로 등반, 위장, 도약 등 서로 다른 행동 패턴을 지닌 핵심 포식자. 머리는 단단하므로 측면이나 후면을 노려야 한다.",
        updated: "2026-11-24"
    },
    {
        id: 4,
        category: "생태계",
        title: "스캐빈저 (Scavengers)",
        summary: "도구를 다루고 무리 지어 행동하는 지능형 생물. 진주를 건네거나 위협을 피하면 평판이 올라 통행과 협력을 얻을 수 있다.",
        updated: "2026-11-23"
    },
    {
        id: 5,
        category: "지역",
        title: "외곽 (Outskirts)",
        summary: "대부분의 여정이 시작되는 구역. 먹이와 피난처가 고르게 분포해 기본 이동과 은신을 익히기 좋다.",
        updated: "2026-11-22"
    },
    {
        id: 6,
        category: "아이템",
        title: "창과 돌 (Spear & Rock)",
        summary: "가장 흔하게 쓰이는 생존 도구. 돌로 포식자의 방어를 무너뜨린 뒤 창을 던져 제압하거나 벽에 꽂아 발판으로 쓴다.",
        updated: "2026-11-21"
    }
];

const RECENT_UPDATES = [
    { title: "생존자 (The Survivor)", time: "10분 전" },
    { title: "카르마 게이트 통과 조건", time: "1시간 전" },
    { title: "도마뱀 종별 체력표", time: "3시간 전" },
    { title: "산업 단지 지도 정리", time: "어제" }
];

const QUICK_LINKS = [
    "초보자 생존 가이드",
    "전체 지역 연결 지도",
    "크리처 도감 및 관계도",
    "조작법 및 고급 이동 기술"
];

function MainContent(props) {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const [selectedCategory, setSelectedCategory] = useState("전체");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredArticles = ARTICLES.filter((article) => {
        const matchesCategory =
            selectedCategory === "전체" || article.category === selectedCategory;
        const keyword = searchQuery.trim().toLowerCase();
        const matchesSearch =
            keyword === "" ||
            article.title.toLowerCase().includes(keyword) ||
            article.summary.toLowerCase().includes(keyword);
        return matchesCategory && matchesSearch;
    });

    return (
        <div className={`theme-container ${theme}`}>
            <header className="wiki-header">
                <div className="wiki-header-inner">
                    <div className="wiki-brand">
                        <span className="wiki-logo">RW</span>
                        <span className="wiki-title">Rain World Wiki</span>
                    </div>

                    <div className="wiki-controls">
                        <input
                            type="text"
                            className="wiki-search"
                            placeholder="문서 검색..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button className="theme-button" onClick={toggleTheme}>
                            {theme === "light" ? "다크 모드" : "라이트 모드"}
                        </button>
                    </div>
                </div>
            </header>

            <main className="wiki-main">
                <section className="wiki-hero">
                    <div className="hero-text">
                        <h1>Rain World 생태계 아카이브</h1>
                        <p>
                            폭우가 쏟아지는 폐허 속 슬러그캣, 포식자 생태계, 지역 구조와
                            생존 정보를 정리하는 게임 위키입니다.
                        </p>
                    </div>
                    <div className="wiki-stats">
                        <div className="stat-item">
                            <span className="stat-value">142</span>
                            <span className="stat-label">등록 문서</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">12</span>
                            <span className="stat-label">주요 지역</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">v1.9</span>
                            <span className="stat-label">기준 버전</span>
                        </div>
                    </div>
                </section>

                <div className="wiki-layout">
                    <section className="wiki-content">
                        <div className="category-tabs">
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    className={`category-tab ${
                                        selectedCategory === category ? "active" : ""
                                    }`}
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {filteredArticles.length > 0 ? (
                            <div className="article-grid">
                                {filteredArticles.map((article) => (
                                    <article key={article.id} className="article-card">
                                        <div className="article-meta">
                                            <span className="article-tag">
                                                {article.category}
                                            </span>
                                            <span className="article-date">
                                                {article.updated}
                                            </span>
                                        </div>
                                        <h2 className="article-title">{article.title}</h2>
                                        <p className="article-summary">{article.summary}</p>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                검색 조건과 일치하는 문서가 없습니다.
                            </div>
                        )}
                    </section>

                    <aside className="wiki-sidebar">
                        <div className="sidebar-box">
                            <h3>주요 포털</h3>
                            <ul className="quick-links">
                                {QUICK_LINKS.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#top"
                                            onClick={(e) => e.preventDefault()}
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="sidebar-box">
                            <h3>최근 변경 문서</h3>
                            <ul className="recent-list">
                                {RECENT_UPDATES.map((item) => (
                                    <li key={item.title}>
                                        <span className="recent-title">{item.title}</span>
                                        <span className="recent-time">{item.time}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="sidebar-box tip-box">
                            <h3>생존 메모</h3>
                            <p>
                                비가 시작되기 전에 충분한 식량을 확보하고 피난처에
                                들어가야 다음 주기로 넘어가며 카르마 단계가 상승합니다.
                            </p>
                        </div>
                    </aside>
                </div>
            </main>

            <footer className="wiki-footer">
                Rain World Wiki Prototype · Theme: {theme.toUpperCase()}
            </footer>
        </div>
    );
}

export default MainContent;