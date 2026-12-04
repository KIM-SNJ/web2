// 모든 문서(생물·슬러그캣·아이템·음식·업적)를 한곳에서 찾기 위한 도우미
import creatures, { CATEGORY_LABEL } from './creatures';
import slugcats from './slugcats';
import { items, foods, achievements, ITEM_CATEGORY_LABEL } from './items';
import regions from './regions';

export const KIND_LABEL = {
    creature: '생물',
    slugcat: '슬러그캣',
    item: '아이템',
    food: '음식',
    achievement: '업적',
};

// 문서 종류별 목록 페이지 이름 (App.jsx 의 page.name 과 같다)
export const KIND_PAGE = {
    creature: 'creatures',
    slugcat: 'slugcats',
    item: 'items',
    food: 'foods',
    achievement: 'achievements',
};

export const ALL_ENTRIES = [...slugcats, ...creatures, ...items, ...foods, ...achievements];

// 북마크와 최근 본 문서는 '종류:id' 형태의 문자열로 저장한다.
export function entryKey(entry) {
    return entry.kind + ':' + entry.id;
}

export function findEntry(kind, id) {
    return ALL_ENTRIES.find((entry) => entry.kind === kind && entry.id === id);
}

export function findByKey(key) {
    return ALL_ENTRIES.find((entry) => entryKey(entry) === key);
}

// 검색어가 한글 이름이나 영문명에 들어 있는지 확인한다. (word 는 소문자)
export function matchesKeyword(entry, word) {
    const name = entry.name.toLowerCase();
    const en = (entry.en || '').toLowerCase();
    return name.includes(word) || en.includes(word);
}

// 카드와 상세 페이지에 붙는 분류 이름표
export function entryTag(entry) {
    if (entry.kind === 'creature') {
        const label = CATEGORY_LABEL[entry.category];
        return entry.group === 'lizard' ? label + ' · 도마뱀' : label;
    }
    if (entry.kind === 'slugcat') return '슬러그캣';
    if (entry.kind === 'item') return ITEM_CATEGORY_LABEL[entry.category];
    if (entry.kind === 'food') return '음식';
    return entry.category === 'story' ? '스토리 업적' : '통행권';
}

// 이름표 색상을 정하는 CSS 클래스
export function entryTone(entry) {
    if (entry.kind === 'creature') return 'tone-' + entry.category;
    if (entry.kind === 'slugcat') return 'tone-slugcat';
    if (entry.kind === 'item') return 'tone-item-' + entry.category;
    if (entry.kind === 'food') return 'tone-food';
    return entry.category === 'story' ? 'tone-story' : 'tone-passage';
}

// 어떤 문서가 나오는 구역 목록
export function regionsOf(entry) {
    return regions.filter((region) => {
        if (entry.kind === 'creature') return region.creatures.includes(entry.id);
        if (entry.kind === 'item') return region.items.includes(entry.id);
        if (entry.kind === 'food') return region.foods.includes(entry.id);
        return false;
    });
}
