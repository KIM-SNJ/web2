import React, { useState, useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import FilterButtons from '../components/FilterButtons';
import EntryCard from '../components/EntryCard';
import CreatureTabs from '../components/CreatureTabs';
import useSpoiler from '../hooks/useSpoiler';
import creatures, { CREATURE_CATEGORIES } from '../data/creatures';
import { entryKey, matchesKeyword } from '../data/entries';

const HOSTILE_GROUPS = [
    { value: 'all', label: '적대 전체' },
    { value: 'normal', label: '일반' },
    { value: 'lizard', label: '도마뱀' },
];

// 분류별 개수 (버튼 옆 숫자)
const CATEGORY_COUNTS = {};
CREATURE_CATEGORIES.forEach((category) => {
    CATEGORY_COUNTS[category.value] = category.value === 'all'
        ? creatures.length
        : creatures.filter((creature) => creature.category === category.value).length;
});

// 생물 도감 목록: 실시간 검색 + 분류 필터 + 스포일러 가림막
function CreatureListPage({ bookmarks, onToggleBookmark, onOpenEntry, onNavigate }) {
    const [keyword, setKeyword] = useState('');
    const [category, setCategory] = useState('all');
    const [hostileGroup, setHostileGroup] = useState('all');
    const spoiler = useSpoiler();

    // 검색어나 필터가 바뀔 때만 목록을 다시 계산한다. (7장 useMemo)
    const filtered = useMemo(() => {
        const word = keyword.trim().toLowerCase();

        return creatures.filter((creature) => {
            if (word !== '' && !matchesKeyword(creature, word)) return false;
            if (category !== 'all' && creature.category !== category) return false;
            if (category === 'hostile' && hostileGroup !== 'all' && creature.group !== hostileGroup) return false;
            return true;
        });
    }, [keyword, category, hostileGroup]);

    const handleCategory = (value) => {
        setCategory(value);
        setHostileGroup('all');
    };

    const handleReset = () => {
        setKeyword('');
        setCategory('all');
        setHostileGroup('all');
    };

    return (
        <>
            <PageHeader
                eyebrow="생물 도감"
                title="생물 목록"
                desc="이름으로 검색하거나 분류를 골라 원하는 생물을 찾아보세요. 카드를 누르면 상세 페이지로 이동합니다."
            >
                <CreatureTabs current="creatures" onNavigate={onNavigate} />
            </PageHeader>

            <section className="panel toolbar">
                <SearchBar value={keyword} onChange={setKeyword} placeholder="생물 이름을 입력하세요 (영문명도 가능)" />
                <FilterButtons
                    label="분류"
                    options={CREATURE_CATEGORIES}
                    value={category}
                    onChange={handleCategory}
                    counts={CATEGORY_COUNTS}
                />
                {/* 적대 탭을 골랐을 때만 도마뱀 하위 탭이 나타난다. */}
                {category === 'hostile' && (
                    <FilterButtons
                        label="적대 세부"
                        options={HOSTILE_GROUPS}
                        value={hostileGroup}
                        onChange={setHostileGroup}
                    />
                )}
            </section>

            <div className="result-bar">
                <p className="result-count" aria-live="polite">
                    <strong>{filtered.length}</strong>종 표시 중
                </p>
                <button
                    type="button"
                    className={spoiler.showAll ? 'chip-btn is-active' : 'chip-btn'}
                    aria-pressed={spoiler.showAll}
                    onClick={spoiler.toggleAll}
                >
                    {spoiler.showAll ? '스포일러 다시 가리기' : '스포일러 모두 보기'}
                </button>
            </div>

            {filtered.length === 0 ? (
                <div className="empty">
                    <p>조건에 맞는 생물이 없습니다.</p>
                    <button type="button" className="btn" onClick={handleReset}>검색·필터 초기화</button>
                </div>
            ) : (
                <div className="card-grid">
                    {filtered.map((creature) => {
                        const key = entryKey(creature);
                        return (
                            <EntryCard
                                key={key}
                                entry={creature}
                                bookmarked={bookmarks.includes(key)}
                                onToggleBookmark={onToggleBookmark}
                                onOpen={onOpenEntry}
                                hidden={creature.spoiler && !spoiler.isOpen(key)}
                                onToggleSpoiler={() => spoiler.toggle(key)}
                            />
                        );
                    })}
                </div>
            )}
        </>
    );
}

export default CreatureListPage;
