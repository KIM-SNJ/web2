import React from 'react';

// 즐겨찾기 별 버튼 (★ 추가됨 / ☆ 추가 안 됨)
function BookmarkButton({ active, onToggle, name, withText }) {
    return (
        <button
            type="button"
            className={active ? 'star is-active' : 'star'}
            aria-pressed={active}
            aria-label={active ? name + ' 북마크 해제' : name + ' 북마크 추가'}
            title={active ? '북마크 해제' : '북마크 추가'}
            onClick={onToggle}
        >
            <span aria-hidden="true">{active ? '★' : '☆'}</span>
            {withText && <span className="star-text">{active ? '북마크됨' : '북마크'}</span>}
        </button>
    );
}

export default BookmarkButton;
