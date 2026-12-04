// 월드 맵 구역 데이터
//
// x, y      : 지도 이미지 위에서 구역 표시가 놓이는 위치 (왼쪽·위쪽 기준 %, 0~100)
// desc      : 구역 설명
// creatures : 그 구역에 나오는 생물의 id (creatures.js 의 id)
// items     : 그 구역에서 얻는 아이템의 id (items.js 의 items)
// foods     : 그 구역에서 얻는 음식의 id (items.js 의 foods)
//
// 출몰 목록은 생존자 기준으로 대표적인 것만 적었다.

const regions = [
    {
        id: 'outskirts', name: '교외', en: 'Outskirts', x: 33, y: 63.5,
        desc: '여정이 시작되는 폐허 지역. 비교적 안전해서 기본기를 익히기 좋다.',
        creatures: ['lizard-green', 'lizard-pink', 'lizard-blue', 'batfly', 'squidcada', 'scavenger', 'vulture', 'centipede', 'pole-plant', 'living-grass', 'pincer-bug'],
        items: ['rock', 'spear', 'bat-grass', 'firecracker-plant', 'noodlefly-egg'],
        foods: ['blue-fruit', 'popcorn-plant'],
    },
    {
        id: 'industrial-complex', name: '공업 단지', en: 'Industrial Complex', x: 40, y: 55,
        desc: '낡은 공장 시설이 이어지는 지역. 여러 지역으로 통하는 길목이다.',
        creatures: ['lizard-pink', 'lizard-blue', 'batfly', 'squidcada', 'squid', 'snail', 'beehive', 'garbage-worm', 'vulture-grub', 'centipede', 'vulture', 'pole-plant', 'pincer-bug'],
        items: ['rock', 'spear', 'explosive-spear', 'bomb', 'bat-grass', 'firecracker-plant', 'lantern', 'noodlefly-egg'],
        foods: ['blue-fruit', 'popcorn-plant', 'water-cake'],
    },
    {
        id: 'drainage-system', name: '배수 시스템', en: 'Drainage System', x: 37, y: 71.5,
        desc: '물에 잠긴 하수 시설. 물속 구간이 많아 숨 관리가 중요하다.',
        creatures: ['salamander', 'lizard-green', 'leech', 'snail', 'squid', 'batfly', 'centipede', 'pole-plant', 'pincer-bug'],
        items: ['rock', 'air-grass'],
        foods: ['water-cake'],
    },
    {
        id: 'garbage-wastes', name: '쓰레기 황무지', en: 'Garbage Wastes', x: 53, y: 65.5,
        desc: '쓰레기 더미가 쌓인 지역. 스캐빈저 무리의 터전이다.',
        creatures: ['scavenger', 'garbage-worm', 'brother-long-legs', 'lizard-pink', 'batfly', 'squid', 'snail', 'beehive', 'vulture-grub', 'leech', 'centipede', 'vulture', 'pole-plant', 'pincer-bug'],
        items: ['spear', 'bomb', 'pearl', 'lantern', 'bat-grass', 'firecracker-plant'],
        foods: ['water-cake', 'popcorn-plant', 'blue-fruit'],
    },
    {
        id: 'shoreline', name: '해안선', en: 'Shoreline', x: 78, y: 68.5,
        desc: '넓은 물이 펼쳐진 지역. 깊은 물에는 레비아탄이 산다.',
        creatures: ['jetfish', 'jellyfish', 'squid', 'snail', 'garbage-worm', 'batfly', 'salamander', 'leech', 'leviathan', 'vulture'],
        items: ['air-grass', 'pearl', 'firecracker-plant'],
        foods: ['water-cake', 'popcorn-plant'],
    },
    {
        id: 'shaded-citadel', name: '그늘진 성채', en: 'Shaded Citadel', x: 65, y: 53.5,
        desc: '빛이 거의 들지 않는 어두운 지역. 조명 없이는 지나기 어렵다.',
        creatures: ['lantern-mouse', 'eggbug', 'batfly', 'scavenger', 'spider', 'lizard-black', 'scissor-bird', 'centipede', 'pincer-bug', 'echo'],
        items: ['lantern', 'flashbang', 'mushroom', 'bomb'],
        foods: ['slime-mold', 'water-cake'],
    },
    {
        id: 'chimney-canopy', name: '굴뚝 덮개', en: 'Chimney Canopy', x: 48.5, y: 39.5,
        desc: '높은 굴뚝과 구조물이 얽힌 고지대. 하늘이 열려 있어 독수리를 조심해야 한다.',
        creatures: ['lizard-white', 'batfly', 'squidcada', 'sticky-worm', 'garbage-worm', 'vulture-grub', 'spider', 'vulture', 'pole-plant', 'pincer-bug', 'echo'],
        items: ['rock', 'spear', 'bat-grass', 'bomb', 'lantern', 'firecracker-plant'],
        foods: ['blue-fruit', 'popcorn-plant'],
    },
    {
        id: 'sky-islands', name: '하늘 섬', en: 'Sky Islands', x: 21.5, y: 37.5,
        desc: '구름 위로 솟은 높은 구조물 지역. 발을 헛디디면 그대로 추락한다.',
        creatures: ['lizard-yellow', 'lizard-sky', 'eggbug', 'batfly', 'squidcada', 'scavenger', 'vulture', 'king-vulture', 'pole-plant', 'pincer-bug', 'echo'],
        items: ['spear', 'bat-grass', 'firecracker-plant', 'noodlefly-egg'],
        foods: ['popcorn-plant', 'blue-fruit'],
    },
    {
        id: 'farm-arrays', name: '농장 배열', en: 'Farm Arrays', x: 13.5, y: 55.5,
        desc: '넓은 들판이 펼쳐진 지역. 살아있는 풀 지대는 토끼사슴을 타고 건넌다.',
        creatures: ['rabbit-deer', 'eggbug', 'batfly', 'squid', 'noodlefly-mother', 'noodlefly-baby', 'beehive', 'scavenger', 'vulture-grub', 'lizard-yellow', 'spider', 'centipede', 'vulture', 'pole-plant', 'living-grass', 'echo'],
        items: ['spore-plant', 'noodlefly-egg', 'firecracker-plant', 'bomb', 'lantern'],
        foods: ['popcorn-plant', 'eggbug-egg', 'blue-fruit', 'water-cake'],
    },
    {
        id: 'subterranean', name: '지하', en: 'Subterranean', x: 34, y: 80.5,
        desc: '땅속 깊이 이어지는 지역. 가장 깊은 곳은 심연으로 통한다.',
        creatures: ['lizard-black', 'batfly', 'scavenger', 'spider', 'scissor-bird', 'centipede', 'leviathan', 'living-grass', 'pincer-bug', 'echo'],
        items: ['rock', 'flashbang', 'lantern', 'firecracker-plant'],
        foods: ['popcorn-plant', 'water-cake'],
    },
    {
        id: 'exterior', name: '외벽', en: 'The Exterior', x: 68, y: 36.5,
        desc: '거대한 구조물의 바깥벽. 넓은 낭떠러지는 끈끈이벌레로 건넌다.',
        creatures: ['lizard-sky', 'lizard-white', 'sticky-worm', 'batfly', 'daddy-long-legs', 'king-vulture', 'pole-plant', 'pincer-bug', 'echo'],
        items: ['spear', 'firecracker-plant'],
        foods: ['slime-mold'],
    },
    {
        id: 'five-pebbles', name: '다섯 조약돌', en: 'Five Pebbles', x: 82, y: 21,
        desc: '거대한 구조물의 내부.',
        creatures: ['daddy-long-legs', 'pebbles', 'overseer'],
        items: ['pearl'],
        foods: ['neuron'],
    },
    {
        id: 'looks-to-the-moon', name: '달을 향해 보라', en: 'Looks to the Moon', x: 92, y: 63,
        desc: '해안선 끝에 있는 무너진 구조물.',
        creatures: ['moon', 'overseer'],
        items: ['pearl'],
        foods: ['neuron'],
    },
    {
        id: 'depths', name: '심연', en: 'Depths', x: 19, y: 92,
        desc: '지하의 가장 깊은 곳.',
        creatures: ['guardian', 'void-worm', 'void-egg'],
        items: [],
        foods: [],
    },
];

export default regions;
