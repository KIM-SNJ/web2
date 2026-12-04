import { useState } from 'react';

// 커스텀 훅(7장): 스포일러 항목을 하나씩 또는 한꺼번에 열고 닫는 상태를 관리한다.
function useSpoiler() {
    const [showAll, setShowAll] = useState(false);
    const [openKeys, setOpenKeys] = useState([]);

    const isOpen = (key) => showAll || openKeys.includes(key);

    const toggle = (key) => {
        if (openKeys.includes(key)) {
            setOpenKeys(openKeys.filter((k) => k !== key));
        } else {
            setOpenKeys([...openKeys, key]);
        }
    };

    const toggleAll = () => {
        setShowAll(!showAll);
        setOpenKeys([]);
    };

    return { showAll, isOpen, toggle, toggleAll };
}

export default useSpoiler;
