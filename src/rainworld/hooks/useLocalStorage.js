import { useState, useEffect } from 'react';

// 커스텀 훅(7장): useState처럼 쓰지만 값이 브라우저(localStorage)에 저장되어
// 새로고침하거나 브라우저를 닫았다 열어도 그대로 남는다.
function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = window.localStorage.getItem(key);
            return saved !== null ? JSON.parse(saved) : initialValue;
        } catch (error) {
            return initialValue;
        }
    });

    // 값이 바뀔 때마다 저장한다.
    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            // 저장 공간을 쓸 수 없는 환경에서는 화면에만 유지한다.
        }
    }, [key, value]);

    return [value, setValue];
}

export default useLocalStorage;
