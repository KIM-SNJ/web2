import React from 'react';

// 생물 도감 안에서 '생물 목록'과 '생태계 시스템' 화면을 오가는 탭
function CreatureTabs({ current, onNavigate }) {
    return (
        <div className="tabs" role="tablist" aria-label="생물 도감 보기 방식">
            <button
                type="button"
                role="tab"
                aria-selected={current === 'creatures'}
                className={current === 'creatures' ? 'tab is-active' : 'tab'}
                onClick={() => onNavigate('creatures')}
            >
                생물 목록
            </button>
            <button
                type="button"
                role="tab"
                aria-selected={current === 'ecosystem'}
                className={current === 'ecosystem' ? 'tab is-active' : 'tab'}
                onClick={() => onNavigate('ecosystem')}
            >
                생태계 시스템
            </button>
        </div>
    );
}

export default CreatureTabs;
