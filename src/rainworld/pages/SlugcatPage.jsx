import React from 'react';
import PageHeader from '../components/PageHeader';
import EntryCard from '../components/EntryCard';
import Difficulty from '../components/Difficulty';
import slugcats from '../data/slugcats';
import { entryKey } from '../data/entries';

// 슬러그캣 도감: 플레이어블 캐릭터의 특징과 난이도를 카드로 보여 준다.
function SlugcatPage({ bookmarks, onToggleBookmark, onOpenEntry }) {
    return (
        <>
            <PageHeader
                eyebrow="슬러그캣 도감"
                title="슬러그캣"
                desc="플레이어블 캐릭터인 슬러그캣의 특징과 난이도를 정리했습니다. 카드를 누르면 상세 페이지로 이동합니다."
            />

            <div className="card-grid slugcat-grid">
                {slugcats.map((slugcat) => (
                    <EntryCard
                        key={entryKey(slugcat)}
                        entry={slugcat}
                        bookmarked={bookmarks.includes(entryKey(slugcat))}
                        onToggleBookmark={onToggleBookmark}
                        onOpen={onOpenEntry}
                    >
                        <Difficulty slugcat={slugcat} />
                    </EntryCard>
                ))}
            </div>
        </>
    );
}

export default SlugcatPage;
