import React, { useState, useMemo } from 'react';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import FilterButtons from '../components/FilterButtons';
import EntryCard from '../components/EntryCard';
import { entryKey, matchesKeyword } from '../data/entries';

// 아이템·음식·업적이 함께 쓰는 목록 페이지. 무엇을 보여 줄지는 props 로 받는다. (5장 props, 13장 특수화)
//   categories : 분류 버튼 목록 (없으면 분류 필터를 숨긴다)
function CatalogPage({ eyebrow, title, desc, entries, categories, searchPlaceholder, bookmarks, onToggleBookmark, onOpenEntry }) {
    const [keyword, setKeyword] = useState('');
    const [category, setCategory] = useState('all');

    const filtered = useMemo(() => {
        const word = keyword.trim().toLowerCase();
        return entries.filter((entry) => {
            if (word !== '' && !matchesKeyword(entry, word)) return false;
            if (category !== 'all' && entry.category !== category) return false;
            return true;
        });
    }, [entries, keyword, category]);

    const handleReset = () => {
        setKeyword('');
        setCategory('all');
    };

    return (
        <>
            <PageHeader eyebrow={eyebrow} title={title} desc={desc} />

            <section className="panel toolbar">
                <SearchBar value={keyword} onChange={setKeyword} placeholder={searchPlaceholder} />
                {categories && (
                    <FilterButtons label="분류" options={categories} value={category} onChange={setCategory} />
                )}
            </section>

            <div className="result-bar">
                <p className="result-count" aria-live="polite">
                    <strong>{filtered.length}</strong>개 표시 중
                </p>
            </div>

            {filtered.length === 0 ? (
                <div className="empty">
                    <p>조건에 맞는 항목이 없습니다.</p>
                    <button type="button" className="btn" onClick={handleReset}>검색·필터 초기화</button>
                </div>
            ) : (
                <div className="card-grid">
                    {filtered.map((entry) => (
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
        </>
    );
}

export default CatalogPage;
