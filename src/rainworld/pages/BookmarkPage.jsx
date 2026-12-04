import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import FilterButtons from '../components/FilterButtons';
import EntryCard from '../components/EntryCard';
import { entryKey, findByKey, KIND_LABEL } from '../data/entries';

const KIND_OPTIONS = [
    { value: 'all', label: '전체' },
    { value: 'creature', label: KIND_LABEL.creature },
    { value: 'slugcat', label: KIND_LABEL.slugcat },
    { value: 'item', label: KIND_LABEL.item },
    { value: 'food', label: KIND_LABEL.food },
    { value: 'achievement', label: KIND_LABEL.achievement },
];

// 즐겨찾기한 문서만 모아 보는 페이지
function BookmarkPage({ bookmarks, onToggleBookmark, onOpenEntry, onNavigate }) {
    const [kind, setKind] = useState('all');

    const entries = bookmarks.map((key) => findByKey(key)).filter((entry) => entry);
    const shown = entries.filter((entry) => kind === 'all' || entry.kind === kind);

    return (
        <>
            <PageHeader
                eyebrow="나만의 북마크"
                title="북마크"
                desc="카드나 상세 페이지의 별(☆)을 눌러 즐겨찾기한 문서가 여기에 모입니다. 브라우저를 닫아도 유지됩니다."
            />

            {entries.length === 0 ? (
                <div className="empty">
                    <p>아직 북마크한 문서가 없습니다.</p>
                    <button type="button" className="btn btn-primary" onClick={() => onNavigate('creatures')}>
                        생물 도감 둘러보기
                    </button>
                </div>
            ) : (
                <>
                    <section className="panel toolbar">
                        <FilterButtons label="종류" options={KIND_OPTIONS} value={kind} onChange={setKind} />
                    </section>

                    <div className="result-bar">
                        <p className="result-count" aria-live="polite">
                            <strong>{shown.length}</strong>개 표시 중 (전체 {entries.length}개)
                        </p>
                    </div>

                    {shown.length === 0 ? (
                        <p className="empty">이 종류로 북마크한 문서가 없습니다.</p>
                    ) : (
                        <div className="card-grid">
                            {shown.map((entry) => (
                                <EntryCard
                                    key={entryKey(entry)}
                                    entry={entry}
                                    bookmarked={true}
                                    onToggleBookmark={onToggleBookmark}
                                    onOpen={onOpenEntry}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}
        </>
    );
}

export default BookmarkPage;
