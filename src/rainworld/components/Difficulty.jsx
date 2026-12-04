import React from 'react';

// 슬러그캣 난이도를 칸으로 보여 주는 작은 컴포넌트
function Difficulty({ slugcat }) {
    return (
        <span className="difficulty">
            <span className="difficulty-label">난이도</span>
            {slugcat.level > 0 && (
                <span className="difficulty-dots" aria-hidden="true">
                    {[1, 2, 3].map((step) => (
                        <span key={step} className={step <= slugcat.level ? 'dot is-on' : 'dot'} />
                    ))}
                </span>
            )}
            <span className="difficulty-text">{slugcat.difficulty}</span>
        </span>
    );
}

export default Difficulty;
