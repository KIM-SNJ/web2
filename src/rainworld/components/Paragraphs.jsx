import React from 'react';

// 문단 배열을 화면에 그린다. 아직 내용이 없으면 '준비 중' 안내를 대신 보여 준다. (9장 조건부 렌더링)
function Paragraphs({ list, emptyText }) {
    if (!list || list.length === 0) {
        return <p className="placeholder">{emptyText || '내용 준비 중입니다.'}</p>;
    }

    return (
        <>
            {list.map((text, index) => (
                <p key={index} className="description">{text}</p>
            ))}
        </>
    );
}

export default Paragraphs;
