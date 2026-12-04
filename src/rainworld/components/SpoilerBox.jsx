import React, { useState } from 'react';

// 스포일러 가림막. 기본은 흐리게 가려 두고, 영역이나 버튼을 누르면 열린다. 다시 닫을 수도 있다.
function SpoilerBox({ label, children }) {
    const [open, setOpen] = useState(false);

    return (
        <div className={open ? 'spoiler is-open' : 'spoiler'}>
            <div className="spoiler-bar">
                <span className="spoiler-label">스포일러 · {label}</span>
                <button
                    type="button"
                    className="chip-btn"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? '다시 가리기' : '내용 보기'}
                </button>
            </div>
            <div
                className="spoiler-content"
                aria-hidden={!open}
                onClick={() => {
                    if (!open) setOpen(true);
                }}
            >
                <div className="spoiler-inner">{children}</div>
                {!open && <p className="spoiler-hint">눌러서 내용 보기</p>}
            </div>
        </div>
    );
}

export default SpoilerBox;
