import React, { useRef } from 'react';

// 검색 입력창 (11장 제어 컴포넌트). 지우기 버튼을 누르면 입력창에 다시 포커스를 준다. (7장 useRef)
function SearchBar({ value, onChange, placeholder }) {
    const inputRef = useRef(null);

    const handleClear = () => {
        onChange('');
        inputRef.current.focus();
    };

    return (
        <div className="search">
            <label className="filter-label" htmlFor="search-input">검색</label>
            <div className="search-box">
                <input
                    id="search-input"
                    ref={inputRef}
                    type="text"
                    value={value}
                    placeholder={placeholder}
                    autoComplete="off"
                    onChange={(event) => onChange(event.target.value)}
                />
                {value !== '' && (
                    <button type="button" className="search-clear" onClick={handleClear}>
                        지우기
                    </button>
                )}
            </div>
        </div>
    );
}

export default SearchBar;
