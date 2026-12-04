import React from 'react';
import WikiArticle from '../components/WikiArticle';
import BookmarkButton from '../components/BookmarkButton';
import SpoilerBox from '../components/SpoilerBox';
import Paragraphs from '../components/Paragraphs';
import Difficulty from '../components/Difficulty';
import { entryTag, entryTone, regionsOf, KIND_LABEL, KIND_PAGE } from '../data/entries';

// 이 문서가 나오는 구역 목록. 누르면 월드 맵의 해당 구역으로 이동한다.
//   hideEmpty : true 면 구역이 없을 때 아무것도 그리지 않는다
function RegionLinks({ entry, onNavigate, hideEmpty }) {
    const list = regionsOf(entry);

    if (list.length === 0) {
        if (hideEmpty) return null;
        return <p className="placeholder">등록된 구역이 아직 없습니다.</p>;
    }

    return (
        <ul className="region-links">
            {list.map((region) => (
                <li key={region.id}>
                    <button type="button" className="chip-btn" onClick={() => onNavigate('map', { regionId: region.id })}>
                        {region.name} <small>{region.en}</small>
                    </button>
                </li>
            ))}
        </ul>
    );
}

// 문서 종류에 따라 상세 페이지의 섹션 구성을 만든다.
function buildSections(entry, onNavigate) {
    const overview = {
        id: 'sec-overview',
        title: '개요',
        body: (
            <>
                {entry.summary && <p className="description lead">{entry.summary}</p>}
                <Paragraphs list={entry.overview} />
            </>
        ),
    };

    if (entry.kind === 'creature') {
        const sections = [
            overview,
            {
                id: 'sec-habitat',
                title: '주요 출몰 지역',
                body: (
                    <>
                        {entry.habitat.length > 0 && <Paragraphs list={entry.habitat} />}
                        {regionsOf(entry).length > 0 && (
                            <p className="description">구역을 누르면 월드 맵에서 위치를 확인할 수 있습니다.</p>
                        )}
                        <RegionLinks entry={entry} onNavigate={onNavigate} hideEmpty={entry.habitat.length > 0} />
                    </>
                ),
            },
            { id: 'sec-tips', title: '대처법', body: <Paragraphs list={entry.tips} /> },
        ];

        // 스토리 내용이 있는 생물에만 스포일러 섹션을 붙인다.
        if (entry.story.length > 0) {
            sections.push({
                id: 'sec-story',
                title: '스토리·스포일러',
                body: (
                    <SpoilerBox label="스토리와 관련된 내용">
                        <Paragraphs list={entry.story} />
                    </SpoilerBox>
                ),
            });
        }

        return sections;
    }

    if (entry.kind === 'slugcat') {
        const sections = [
            overview,
            {
                id: 'sec-traits',
                title: '특징',
                body: (
                    <>
                        <dl className="info-list">
                            <div><dt>영문명</dt><dd>{entry.en}</dd></div>
                            <div><dt>난이도</dt><dd><Difficulty slugcat={entry} /></dd></div>
                        </dl>
                        <Paragraphs list={entry.traits} />
                    </>
                ),
            },
            { id: 'sec-tips', title: '플레이 팁', body: <Paragraphs list={entry.tips} /> },
        ];

        if (entry.story.length > 0) {
            sections.push({
                id: 'sec-story',
                title: '스토리·스포일러',
                body: (
                    <SpoilerBox label="캠페인 스토리">
                        <Paragraphs list={entry.story} />
                    </SpoilerBox>
                ),
            });
        }

        return sections;
    }

    if (entry.kind === 'achievement') {
        // 스토리 업적은 달성 조건 자체가 스포일러이므로 가림막 안에 넣는다.
        if (entry.secret) {
            return [
                overview,
                {
                    id: 'sec-condition',
                    title: '달성 조건',
                    body: (
                        <SpoilerBox label="달성 조건">
                            <Paragraphs list={entry.condition} />
                        </SpoilerBox>
                    ),
                },
                {
                    id: 'sec-tips',
                    title: '달성 팁',
                    body: (
                        <SpoilerBox label="달성 팁">
                            <Paragraphs list={entry.tips} />
                        </SpoilerBox>
                    ),
                },
            ];
        }

        return [
            overview,
            { id: 'sec-condition', title: '달성 조건', body: <Paragraphs list={entry.condition} /> },
            { id: 'sec-tips', title: '달성 팁', body: <Paragraphs list={entry.tips} /> },
        ];
    }

    // 아이템과 음식
    return [
        overview,
        { id: 'sec-effect', title: entry.kind === 'food' ? '포만도와 효과' : '효과', body: <Paragraphs list={entry.effect} /> },
        {
            id: 'sec-location',
            title: '획득 위치',
            body: (
                <>
                    <Paragraphs list={entry.location} emptyText="획득 위치 설명 준비 중입니다." />
                    <RegionLinks entry={entry} onNavigate={onNavigate} hideEmpty={entry.location.length > 0} />
                </>
            ),
        },
    ];
}

// 생물·슬러그캣·아이템·음식·업적이 함께 쓰는 상세 페이지
function DetailPage({ entry, bookmarked, onToggleBookmark, onNavigate }) {
    const listPage = KIND_PAGE[entry.kind];
    const fit = entry.kind === 'creature' ? 'fit-cover' : 'fit-contain';

    return (
        <>
            <button type="button" className="back-link" onClick={() => onNavigate(listPage)}>
                ← {KIND_LABEL[entry.kind]} 목록으로
            </button>

            <header className={'detail-head kind-' + entry.kind + ' ' + entryTone(entry)}>
                <div className={'detail-media ' + fit}>
                    <img src={entry.img} alt={entry.name + ' 이미지'} />
                </div>
                <div className="detail-info">
                    <p className="eyebrow">{KIND_LABEL[entry.kind]} 문서</p>
                    <h1 className="page-title">{entry.name}</h1>
                    {entry.en && entry.en !== entry.name && <p className="detail-en">{entry.en}</p>}
                    <div className="detail-meta">
                        <span className="card-tag">{entryTag(entry)}</span>
                        {entry.spoiler && <span className="card-tag is-plain">스포일러 포함</span>}
                    </div>
                    <BookmarkButton
                        active={bookmarked}
                        name={entry.name}
                        withText={true}
                        onToggle={() => onToggleBookmark(entry)}
                    />
                </div>
            </header>

            <WikiArticle sections={buildSections(entry, onNavigate)} />
        </>
    );
}

export default DetailPage;
