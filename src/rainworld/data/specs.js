// 시스템 사양 (Steam 상점 페이지의 Windows 사양 기준)
const specs = {
    minimum: [
        { label: '운영체제', value: 'Windows 10 64비트' },
        { label: '프로세서', value: '인텔 4세대 i3 / AMD 1세대 라이젠' },
        { label: '메모리', value: '4 GB RAM' },
        { label: '그래픽', value: '인텔 HD(내장), GeForce 6 시리즈 / Radeon R7 시리즈' },
        { label: '저장 공간', value: '4 GB 사용 가능 공간' },
        { label: '비고', value: '64비트 프로세서와 운영체제 필요' },
    ],
    recommended: [
        { label: '운영체제', value: 'Windows 10 64비트' },
        { label: '프로세서', value: '인텔 6세대 i5 / AMD 2세대 라이젠 이상' },
        { label: '메모리', value: '8 GB RAM' },
        { label: '그래픽', value: 'GeForce 7 시리즈 / Radeon RX400 시리즈 이상' },
        { label: '저장 공간', value: '4 GB 사용 가능 공간' },
        { label: '비고', value: '64비트 프로세서와 운영체제 필요' },
    ],
};

export const SPEC_TABS = [
    { value: 'minimum', label: '최소 사양' },
    { value: 'recommended', label: '권장 사양' },
];

export default specs;
