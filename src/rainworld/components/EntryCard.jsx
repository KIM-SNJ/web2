import React from 'react';
import BookmarkButton from './BookmarkButton';
import { entryTag, entryTone } from '../data/entries';

// 생물·슬러그캣·아이템·음식·업적을 모두 같은 모양으로 보여 주는 요약 카드
//   hidden          : true 면 스포일러 가림막을 씌운다
//   onToggleSpoiler : 가림막을 열고 닫는 함수
//   children        : 카드 아래쪽에 덧붙일 내용 (예: 슬러그캣 난이도)
function EntryCard({ entry, bookmarked, onToggleBookmark, onOpen, hidden, onToggleSpoiler, children }) {
    const fit = entry.kind === 'creature' ? 'fit-cover' : 'fit-contain';

    // 가려진 카드는 누르면 열리고, 열린 카드는 누르면 상세 페이지로 이동한다.
    const handleClick = () => {
        if (hidden) {
            onToggleSpoiler();
        } else {
            onOpen(entry);
        }
    };

    return (
        <article className={'card kind-' + entry.kind + ' ' + entryTone(entry) + (hidden ? ' is-hidden' : '')}>
            <button
                type="button"
                className="card-main"
                onClick={handleClick}
                aria-label={hidden ? '스포일러 항목, 눌러서 보기' : entry.name + ' 문서 열기'}
            >
                <span className={'card-media ' + fit}>
                    <img src={entry.img} alt="" loading="lazy" />
                </span>
                <span className="card-body">
                    <span className="card-tag">{entryTag(entry)}</span>
                    <span className="card-name">{hidden ? '? ? ?' : entry.name}</span>
                    {!hidden && entry.summary && <span className="card-summary">{entry.summary}</span>}
                    {!hidden && children}
                </span>
                {hidden && <span className="card-veil">스포일러<small>눌러서 보기</small></span>}
            </button>

            {!hidden && (
                <BookmarkButton
                    active={bookmarked}
                    name={entry.name}
                    onToggle={() => onToggleBookmark(entry)}
                />
            )}

            {entry.spoiler && !hidden && onToggleSpoiler && (
                <button type="button" className="card-hide" onClick={onToggleSpoiler}>
                    다시 가리기
                </button>
            )}
        </article>
    );
}

export default EntryCard;
