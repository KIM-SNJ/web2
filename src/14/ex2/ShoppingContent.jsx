import { useContext, useState } from "react";
import ThemeContext from "./ThemeContext";
import "./Shopping.css";

import imgSeasonOff from "./assets/01-season-off.png";
import imgSale from "./assets/02-sale.png";
import imgOpenStage from "./assets/03-open-stage.png";
import imgPopupBeauty from "./assets/04-popup-beauty.png";
import imgNewOpen from "./assets/05-new-open.png";
import imgPopupTrend from "./assets/06-popup-trend.png";
import imgMarket from "./assets/07-market.png";
import imgPopupPadding from "./assets/08-popup-padding.png";
import imgPet from "./assets/09-pet.png";

const STORE = "강남점";

const TABS = ["테마", "쇼핑뉴스", "이벤트/사은행사"];
const ACTIVE_TAB = "쇼핑뉴스";

// 정렬방식 옵션: 한 줄에 몇 개씩 보여줄지
const VIEW_OPTIONS = [
    { cols: 3, label: "3개씩 보기" },
    { cols: 4, label: "4개씩 보기" }
];

const ITEMS = [
    {
        id: 1,
        category: "SEASON OFF",
        title: "SEASON OFF",
        period: "26.11.12(목) - 26.11.29(일)",
        place: "각 층 본매장",
        image: imgSeasonOff
    },
    {
        id: 2,
        category: "SALE",
        title: "SALE",
        period: "26.11.12(목) - 26.11.29(일)",
        place: "각 층 본매장",
        image: imgSale
    },
    {
        id: 3,
        category: "OPEN STAGE",
        title: "디올 진저브레드 하우스",
        period: "26.11.20(금) - 26.12.01(화)",
        place: "센트럴 1층 오픈 스테이지&스토어",
        image: imgOpenStage
    },
    {
        id: 4,
        category: "팝업 스토어",
        title: "달바 시그니처 팝업 스토어",
        period: "26.11.20(금) - 26.12.03(목)",
        place: "지하1층 팝업 스토어(시코르 매장 옆)",
        image: imgPopupBeauty
    },
    {
        id: 5,
        category: "신규 오픈",
        title: "새로움으로 스타일 업그레이드",
        period: "26.11.24(화)",
        place: "4층 본매장",
        image: imgNewOpen
    },
    {
        id: 6,
        category: "팝업 스토어",
        title: "트렌디한 브랜드 소식",
        period: "브랜드별 행사기간 상이",
        place: "각 층 행사장",
        image: imgPopupTrend
    },
    {
        id: 7,
        category: "신세계 마켓",
        title: "신세계 마켓 스페셜 위크",
        period: "26.11.20(금) - 26.11.26(목)",
        place: "지하1층 신세계 마켓",
        image: imgMarket
    },
    {
        id: 8,
        category: "팝업 스토어",
        title: "프리미엄 패딩&모피 시즌 매장 오픈",
        period: "브랜드별 행사기간 상이",
        place: "각 층 행사장",
        image: imgPopupPadding
    },
    {
        id: 9,
        category: "반려동물 출입 기준",
        title: "반려동물 출입 기준 안내",
        period: "상시",
        place: "신세계백화점 강남점",
        image: imgPet
    }
];

/** 정렬방식 버튼 아이콘: count x count 격자 */
function GridIcon({ count }) {
    const size = 18;
    const gap = 2;
    const cell = (size - gap * (count - 1)) / count;
    const cells = [];
    for (let row = 0; row < count; row += 1) {
        for (let col = 0; col < count; col += 1) {
            cells.push(
                <rect
                    key={`${row}-${col}`}
                    x={col * (cell + gap)}
                    y={row * (cell + gap)}
                    width={cell}
                    height={cell}
                />
            );
        }
    }
    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            fill="currentColor"
            aria-hidden="true"
        >
            {cells}
        </svg>
    );
}

function ShoppingCard({ item }) {
    return (
        <li className="card">
            <div className="card__thumb">
                <img src={item.image} alt={item.title} loading="lazy" />
            </div>
            <div className="card__body">
                <p className="card__meta">
                    <span>{item.category}</span>
                    <span className="card__store">{STORE}</span>
                </p>
                <h2 className="card__title">{item.title}</h2>
                <p className="card__info">{item.period}</p>
                <p className="card__info">{item.place}</p>
            </div>
        </li>
    );
}

function ShoppingContent(props) {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const [cols, setCols] = useState(4);

    return (
        <div className={`theme-container ${theme}`}>
            <main className="page">
                <div className="topbar">
                    <button className="theme-button" onClick={toggleTheme}>
                        {theme === "light" ? "다크 모드" : "라이트 모드"}
                    </button>
                </div>

                <h1 className="page__title">쇼핑 정보</h1>

                <div className="toolbar">
                    <ul className="tabs">
                        {TABS.map((tab) => (
                            <li
                                key={tab}
                                className={`tabs__item ${
                                    tab === ACTIVE_TAB ? "is-active" : ""
                                }`}
                            >
                                {tab}
                            </li>
                        ))}
                    </ul>

                    <div className="sort" role="group" aria-label="정렬방식">
                        <span className="sort__label">정렬방식</span>
                        {VIEW_OPTIONS.map((option) => (
                            <button
                                key={option.cols}
                                type="button"
                                className={`sort__btn ${
                                    cols === option.cols ? "is-active" : ""
                                }`}
                                aria-pressed={cols === option.cols}
                                aria-label={option.label}
                                title={option.label}
                                onClick={() => setCols(option.cols)}
                            >
                                <GridIcon count={option.cols} />
                            </button>
                        ))}
                    </div>
                </div>

                <ul className={`grid grid--${cols}`}>
                    {ITEMS.map((item) => (
                        <ShoppingCard key={item.id} item={item} />
                    ))}
                </ul>

                <button type="button" className="load-more">
                    LOAD MORE
                </button>
            </main>
        </div>
    );
}

export default ShoppingContent;
