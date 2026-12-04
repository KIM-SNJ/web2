import React from 'react';

// 여러 선택지 중 하나를 고르는 버튼 묶음 (필터, 탭에 공통으로 사용)
function FilterButtons({ label, options, value, onChange, counts }) {
    return (
        <div className="filter-group" role="group" aria-label={label}>
            <span className="filter-label">{label}</span>
            <div className="filter-buttons">
                {options.map((option) => (
                    <button
                        key={option.value}
                        type="button"
                        className={value === option.value ? 'chip-btn is-active' : 'chip-btn'}
                        aria-pressed={value === option.value}
                        onClick={() => onChange(option.value)}
                    >
                        {option.label}
                        {counts && <span className="chip-count">{counts[option.value]}</span>}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default FilterButtons;
