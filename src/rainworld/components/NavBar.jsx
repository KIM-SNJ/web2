import React, { useState } from 'react';

const MENUS = [
    { name: 'home', label: '홈' },
    { name: 'slugcats', label: '슬러그캣' },
    { name: 'creatures', label: '생물 도감' },
    { name: 'items', label: '아이템' },
    { name: 'foods', label: '음식' },
    { name: 'achievements', label: '업적' },
    { name: 'map', label: '월드 맵' },
    { name: 'specs', label: '시스템 사양' },
];

// 모든 페이지 위에 고정되는 공통 네비게이션
function NavBar({ current, onNavigate, bookmarkCount }) {
    // 좁은 화면에서 메뉴를 접고 펴는 상태
    const [menuOpen, setMenuOpen] = useState(false);

    const handleMove = (name) => {
        setMenuOpen(false);
        onNavigate(name);
    };

    return (
        <header className="nav">
            <div className="nav-inner">
                <button type="button" className="nav-logo" onClick={() => handleMove('home')}>
                    Rain World <span>Wiki</span>
                </button>

                <button
                    type="button"
                    className="nav-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="nav-menu"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? '닫기' : '메뉴'}
                </button>

                <nav id="nav-menu" className={menuOpen ? 'nav-menu is-open' : 'nav-menu'} aria-label="주 메뉴">
                    {MENUS.map((menu) => (
                        <button
                            key={menu.name}
                            type="button"
                            className={current === menu.name ? 'nav-link is-active' : 'nav-link'}
                            aria-current={current === menu.name ? 'page' : undefined}
                            onClick={() => handleMove(menu.name)}
                        >
                            {menu.label}
                        </button>
                    ))}
                    <button
                        type="button"
                        className={current === 'bookmarks' ? 'nav-bookmark is-active' : 'nav-bookmark'}
                        aria-current={current === 'bookmarks' ? 'page' : undefined}
                        onClick={() => handleMove('bookmarks')}
                    >
                        <span aria-hidden="true">★</span> 북마크
                        <span className="nav-count">{bookmarkCount}</span>
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default NavBar;
