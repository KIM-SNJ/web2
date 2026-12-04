import React, { useState, useEffect } from 'react';

// 위키 본문 레이아웃: 왼쪽 목차 + 오른쪽 본문
//   - 섹션 제목을 누르면 접기/펼치기 (아코디언)
//   - 목차를 누르면 해당 위치로 부드럽게 스크롤
//   - 스크롤 위치에 따라 목차의 현재 항목 자동 강조
//
// sections = [{ id, title, body, subs: [{ id, title, body }] }]
function WikiArticle({ sections }) {
    const [closedIds, setClosedIds] = useState([]);
    const [activeId, setActiveId] = useState(sections[0].id);

    // 목차에 들어가는 모든 위치의 id 를 한 줄 문자열로 만든다.
    const allIds = [];
    sections.forEach((section) => {
        allIds.push(section.id);
        (section.subs || []).forEach((sub) => allIds.push(sub.id));
    });
    const idText = allIds.join(',');

    // 스크롤할 때마다 화면 위쪽에 걸린 섹션을 찾아 목차에 표시한다. (7장 useEffect)
    useEffect(() => {
        const ids = idText.split(',');

        const handleScroll = () => {
            let current = ids[0];
            ids.forEach((id) => {
                const element = document.getElementById(id);
                if (element && element.getBoundingClientRect().top <= 150) {
                    current = id;
                }
            });
            setActiveId(current);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        // 페이지를 떠날 때 이벤트를 정리한다.
        return () => window.removeEventListener('scroll', handleScroll);
    }, [idText]);

    const toggleSection = (id) => {
        if (closedIds.includes(id)) {
            setClosedIds(closedIds.filter((closedId) => closedId !== id));
        } else {
            setClosedIds([...closedIds, id]);
        }
    };

    const scrollToId = (id) => {
        const element = document.getElementById(id);
        if (!element) return;
        const top = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: top, behavior: 'smooth' });
    };

    // 목차 클릭: 접혀 있던 섹션이면 먼저 펼친 뒤 이동한다.
    const handleTocClick = (sectionId, targetId) => {
        if (closedIds.includes(sectionId)) {
            setClosedIds(closedIds.filter((closedId) => closedId !== sectionId));
            setTimeout(() => scrollToId(targetId), 350);
        } else {
            scrollToId(targetId);
        }
    };

    return (
        <div className="article-layout">
            <aside className="article-side">
                <nav className="panel toc" aria-label="목차">
                    <h2 className="toc-title">목차</h2>
                    <ul className="toc-list">
                        {sections.map((section, index) => (
                            <li key={section.id}>
                                <button
                                    type="button"
                                    className={activeId === section.id ? 'toc-link is-active' : 'toc-link'}
                                    onClick={() => handleTocClick(section.id, section.id)}
                                >
                                    {index + 1}. {section.title}
                                </button>
                                {section.subs && (
                                    <ul className="toc-list toc-sub">
                                        {section.subs.map((sub, subIndex) => (
                                            <li key={sub.id}>
                                                <button
                                                    type="button"
                                                    className={activeId === sub.id ? 'toc-link is-active' : 'toc-link'}
                                                    onClick={() => handleTocClick(section.id, sub.id)}
                                                >
                                                    {index + 1}.{subIndex + 1}. {sub.title}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            <div className="article-main">
                {sections.map((section, index) => {
                    const closed = closedIds.includes(section.id);
                    return (
                        <section key={section.id} id={section.id} className="section-block">
                            <h2 className="section-title">
                                <button
                                    type="button"
                                    aria-expanded={!closed}
                                    onClick={() => toggleSection(section.id)}
                                >
                                    <span className="toggle-icon" aria-hidden="true">{closed ? '[+]' : '[-]'}</span>
                                    {index + 1}. {section.title}
                                </button>
                            </h2>
                            <div className={closed ? 'section-content is-closed' : 'section-content'}>
                                <div className="section-inner">
                                    {section.body}
                                    {(section.subs || []).map((sub, subIndex) => (
                                        <div key={sub.id} id={sub.id} className="sub-section">
                                            <h3 className="sub-section-title">
                                                {index + 1}.{subIndex + 1}. {sub.title}
                                            </h3>
                                            {sub.body}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}

export default WikiArticle;
