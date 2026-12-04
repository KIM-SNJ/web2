import React, { useState, useEffect, useCallback } from 'react';
import './RainWorld.css';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import SlugcatPage from './pages/SlugcatPage';
import CreatureListPage from './pages/CreatureListPage';
import EcosystemPage from './pages/EcosystemPage';
import DetailPage from './pages/DetailPage';
import CatalogPage from './pages/CatalogPage';
import MapPage from './pages/MapPage';
import SpecPage from './pages/SpecPage';
import BookmarkPage from './pages/BookmarkPage';
import useLocalStorage from './hooks/useLocalStorage';
import { items, foods, achievements, ITEM_CATEGORIES, ACHIEVEMENT_CATEGORIES } from './data/items';
import { entryKey, findEntry, findByKey, KIND_PAGE } from './data/entries';

const RECENT_LIMIT = 8;

// 레인월드 위키 전체. 기존 프로젝트에서는 이 컴포넌트 하나만 불러와 렌더링하면 된다.
function RainWorldApp() {
    // 지금 보고 있는 페이지. name 에 따라 아래에서 다른 화면을 그린다. (9장 조건부 렌더링)
    const [page, setPage] = useState({ name: 'home' });

    // 북마크와 최근 본 문서는 여러 페이지가 함께 쓰므로 가장 위인 App 에 둔다. (12장 state 끌어올리기)
    const [bookmarks, setBookmarks] = useLocalStorage('rw-bookmarks', []);
    const [recent, setRecent] = useLocalStorage('rw-recent', []);

    // 위키가 화면에 있는 동안에만 body 여백을 없애고 탭 제목을 바꾼다.
    // 위키가 화면에서 사라지면 원래대로 되돌린다. (7장 useEffect 의 정리 함수)
    useEffect(() => {
        const previousTitle = document.title;
        document.title = 'Rain World Wiki';
        document.body.classList.add('rw-body');

        return () => {
            document.title = previousTitle;
            document.body.classList.remove('rw-body');
        };
    }, []);

    // 페이지가 바뀌면 화면 맨 위로 올린다.
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [page]);

    // 페이지 이동
    const goTo = useCallback((name, params) => {
        setPage({ name: name, ...params });
    }, []);

    // 문서 열기: 상세 페이지로 이동하면서 '최근 본 문서'에 자동으로 기록한다.
    const openEntry = useCallback((entry) => {
        const key = entryKey(entry);
        setRecent((prev) => [key, ...prev.filter((item) => item !== key)].slice(0, RECENT_LIMIT));
        setPage({ name: 'detail', kind: entry.kind, id: entry.id });
    }, [setRecent]);

    // 북마크 추가/해제
    const toggleBookmark = useCallback((entry) => {
        const key = entryKey(entry);
        setBookmarks((prev) => (prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]));
    }, [setBookmarks]);

    // 지금은 없는 문서의 기록은 세지 않는다.
    const validBookmarks = bookmarks.filter((key) => findByKey(key));

    // 모든 목록 페이지에 똑같이 내려 주는 props
    const listProps = {
        bookmarks: validBookmarks,
        onToggleBookmark: toggleBookmark,
        onOpenEntry: openEntry,
        onNavigate: goTo,
    };

    // 네비게이션에서 강조할 메뉴
    let currentMenu = page.name;
    let content;

    if (page.name === 'home') {
        content = <HomePage {...listProps} recent={recent} onClearRecent={() => setRecent([])} />;
    } else if (page.name === 'slugcats') {
        content = <SlugcatPage {...listProps} />;
    } else if (page.name === 'creatures') {
        content = <CreatureListPage {...listProps} />;
    } else if (page.name === 'ecosystem') {
        currentMenu = 'creatures';
        content = <EcosystemPage onNavigate={goTo} />;
    } else if (page.name === 'items') {
        content = (
            <CatalogPage
                key="items"
                {...listProps}
                eyebrow="아이템"
                title="아이템"
                desc="슬러그캣이 줍고, 던지고, 활용할 수 있는 물건들입니다. 효과별로 나누어 볼 수 있습니다."
                entries={items}
                categories={ITEM_CATEGORIES}
                searchPlaceholder="아이템 이름을 입력하세요"
            />
        );
    } else if (page.name === 'foods') {
        content = (
            <CatalogPage
                key="foods"
                {...listProps}
                eyebrow="음식"
                title="음식"
                desc="음식 게이지를 채워 주는 먹을거리입니다. 주기를 넘기려면 충분히 먹어 두어야 합니다."
                entries={foods}
                searchPlaceholder="음식 이름을 입력하세요"
            />
        );
    } else if (page.name === 'achievements') {
        content = (
            <CatalogPage
                key="achievements"
                {...listProps}
                eyebrow="업적"
                title="업적"
                desc="특정 조건을 달성하면 얻는 통행권 업적과, 이야기를 진행하며 얻는 스토리 업적 목록입니다."
                entries={achievements}
                categories={ACHIEVEMENT_CATEGORIES}
                searchPlaceholder="업적 이름을 입력하세요"
            />
        );
    } else if (page.name === 'map') {
        content = <MapPage initialRegionId={page.regionId} onOpenEntry={openEntry} />;
    } else if (page.name === 'specs') {
        content = <SpecPage />;
    } else if (page.name === 'bookmarks') {
        content = <BookmarkPage {...listProps} />;
    } else if (page.name === 'detail') {
        const entry = findEntry(page.kind, page.id);
        currentMenu = KIND_PAGE[page.kind];
        content = (
            <DetailPage
                key={page.kind + ':' + page.id}
                entry={entry}
                bookmarked={validBookmarks.includes(entryKey(entry))}
                onToggleBookmark={toggleBookmark}
                onNavigate={goTo}
            />
        );
    }

    return (
        <div className="rw-app">
            {/* 고정 배경 이미지: 내용이 스크롤되어도 배경은 제자리에 있다. */}
            <div className="app-bg" style={{ backgroundImage: "url('rainworld/ui/back.png')" }} aria-hidden="true" />

            <NavBar current={currentMenu} onNavigate={goTo} bookmarkCount={validBookmarks.length} />

            <main className="wiki-outer-container">{content}</main>

            <footer className="footer-info">
                <div>Rain World는 Videocult에서 개발하고 Akupara Games에서 유통하는 게임입니다.</div>
                <div>React 함수 컴포넌트로 제작한 한국어 팬 위키</div>
            </footer>
        </div>
    );
}

export default RainWorldApp;
