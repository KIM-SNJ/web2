import React from 'react';
import EntryCard from '../components/EntryCard';
import creatures from '../data/creatures';
import slugcats from '../data/slugcats';
import { items, foods, achievements } from '../data/items';
import regions from '../data/regions';
import { entryKey, findByKey } from '../data/entries';

// 메인 홈: 히어로 영역, 게임 개요, 카테고리 메뉴, 최근 본 문서
function HomePage({ recent, bookmarks, onNavigate, onOpenEntry, onToggleBookmark, onClearRecent }) {
    const menus = [
        { name: 'slugcats', label: '슬러그캣', desc: '플레이어블 캐릭터 ' + slugcats.length + '종', img: 'rainworld/slugcats/survivor.png' },
        { name: 'creatures', label: '생물 도감', desc: '생물 ' + creatures.length + '종과 생태계 시스템', img: 'rainworld/ui/icon-creatures.webp' },
        { name: 'items', label: '아이템', desc: '도구와 무기 ' + items.length + '종', img: 'rainworld/ui/icon-items.webp' },
        { name: 'foods', label: '음식', desc: '음식 게이지를 채우는 ' + foods.length + '종', img: 'rainworld/ui/icon-foods.webp' },
        { name: 'achievements', label: '업적', desc: '통행권 ' + achievements.length + '종', img: 'rainworld/ui/icon-achievements.webp' },
        { name: 'map', label: '월드 맵', desc: '구역 ' + regions.length + '곳과 나만의 마크', img: 'rainworld/ui/world-map.png', map: true },
        { name: 'specs', label: '시스템 사양', desc: '최소·권장 사양', glyph: 'PC' },
        { name: 'bookmarks', label: '북마크', desc: '즐겨찾기 ' + bookmarks.length + '개', glyph: '★' },
    ];

    // 저장된 기록(문자열)을 실제 문서 데이터로 바꾼다. 지워진 문서는 걸러 낸다.
    const recentEntries = recent.map((key) => findByKey(key)).filter((entry) => entry);

    return (
        <>
            <section className="hero" style={{ backgroundImage: "url('rainworld/ui/back.png')" }}>
                <div className="hero-rain" aria-hidden="true" />
                <div className="hero-inner">
                    <p className="eyebrow">한국어 위키</p>
                    <h1 className="main-title">Rain World Wiki</h1>
                    <p className="hero-desc">
                        변해버린 생태계 속에서 살아남기 위한 지식을 탐색해 보세요.
                    </p>
                    <div className="hero-actions">
                        <button type="button" className="btn btn-primary" onClick={() => onNavigate('creatures')}>
                            생물 도감 보기
                        </button>
                        <button type="button" className="btn" onClick={() => onNavigate('map')}>
                            월드 맵 열기
                        </button>
                    </div>
                    <ul className="hero-stats">
                        <li><strong>{creatures.length}</strong> 생물</li>
                        <li><strong>{slugcats.length}</strong> 슬러그캣</li>
                        <li><strong>{regions.length}</strong> 구역</li>
                        <li><strong>{items.length + foods.length}</strong> 아이템·음식</li>
                    </ul>
                </div>
            </section>

            <section className="panel home-overview">
                <h2 className="block-title">레인 월드 위키에 오신 것을 환영합니다</h2>
                <p className="description">
                    이곳은 인디 서바이벌 플랫폼 게임 <strong>Rain World(레인 월드)</strong>의 생명체, 아이템, 음식 및
                    통행권 업적 정보를 다루는 한국어 위키 공간입니다.
                </p>
                <p className="description">
                    레인월드는 플레이어블 캐릭터인 슬러그캣 외에도 매우 다양한 생물들이 생태계 속에서 각자의 위치를
                    지키며 복잡한 관계를 맺는 것이 특징인 게임입니다. 생태계의 일원인 슬러그캣으로서 다른 생물들의
                    생태와 특징을 파악하고, 그들과 싸우거나, 사냥하거나, 함께 살아가는 방법을 배워 보세요.
                </p>
            </section>

            <section>
                <h2 className="block-title">카테고리</h2>
                <div className="menu-grid">
                    {menus.map((menu) => (
                        <button key={menu.name} type="button" className="menu-item" onClick={() => onNavigate(menu.name)}>
                            {menu.img ? (
                                <img src={menu.img} alt="" className={menu.map ? 'menu-img is-map' : 'menu-img'} />
                            ) : (
                                <span className="menu-glyph" aria-hidden="true">{menu.glyph}</span>
                            )}
                            <span className="menu-label">{menu.label}</span>
                            <span className="menu-desc">{menu.desc}</span>
                        </button>
                    ))}
                </div>
            </section>

            <section>
                <div className="block-head">
                    <h2 className="block-title">최근 본 문서</h2>
                    {recentEntries.length > 0 && (
                        <button type="button" className="chip-btn" onClick={onClearRecent}>기록 지우기</button>
                    )}
                </div>
                {recentEntries.length === 0 ? (
                    <p className="empty">아직 열어 본 문서가 없습니다. 도감에서 문서를 열면 여기에 자동으로 기록됩니다.</p>
                ) : (
                    <div className="card-grid">
                        {recentEntries.map((entry) => (
                            <EntryCard
                                key={entryKey(entry)}
                                entry={entry}
                                bookmarked={bookmarks.includes(entryKey(entry))}
                                onToggleBookmark={onToggleBookmark}
                                onOpen={onOpenEntry}
                            />
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}

export default HomePage;
