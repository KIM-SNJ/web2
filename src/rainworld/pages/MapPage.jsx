import React, { useState, useRef, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import MarkForm, { MARK_TYPES } from '../components/MarkForm';
import useLocalStorage from '../hooks/useLocalStorage';
import useSpoiler from '../hooks/useSpoiler';
import regions from '../data/regions';
import creatures from '../data/creatures';
import { items, foods } from '../data/items';
import { findEntry, findByKey, entryKey } from '../data/entries';

const ZOOM_MIN = 100;
const ZOOM_MAX = 300;
const ZOOM_STEP = 50;

function markTypeOf(mark) {
    return MARK_TYPES.find((type) => type.value === mark.type);
}

// 마크에 붙일 이름: 생명체·아이템이면 그 이름, 메모면 메모 내용
function markTitle(mark) {
    const target = mark.targetKey ? findByKey(mark.targetKey) : null;
    if (target) return target.name;
    return mark.memo !== '' ? mark.memo : '표시';
}

// 구역 정보에 나오는 생명체·아이템 한 칸. 스포일러는 누르기 전까지 가려 둔다.
function ElementChip({ entry, hidden, onReveal, onOpen }) {
    if (hidden) {
        return (
            <button type="button" className="element-chip is-hidden" onClick={onReveal} aria-label="스포일러 항목, 눌러서 보기">
                <img src={entry.img} alt="" />
                <span>스포일러</span>
            </button>
        );
    }

    return (
        <button type="button" className="element-chip" onClick={() => onOpen(entry)}>
            <img src={entry.img} alt="" />
            <span>{entry.name}</span>
        </button>
    );
}

// 인터랙티브 전체 월드 맵
function MapPage({ initialRegionId, onOpenEntry }) {
    // 내가 추가한 마크는 브라우저에 저장되어 새로고침해도 남는다.
    const [marks, setMarks] = useLocalStorage('rw-map-marks', []);

    const [zoom, setZoom] = useState(ZOOM_MIN);
    const [darkMap, setDarkMap] = useState(true);
    const [showRegions, setShowRegions] = useState(true);
    const [showMarks, setShowMarks] = useState(true);
    const [selectedRegionId, setSelectedRegionId] = useState(initialRegionId || null);
    const [selectedMarkId, setSelectedMarkId] = useState(null);
    const [addMode, setAddMode] = useState(false);
    const [draft, setDraft] = useState(null); // 지도에서 방금 찍은 위치 { x, y }

    const canvasRef = useRef(null); // 지도 영역 (클릭 좌표 계산에 사용)
    const formRef = useRef(null);
    const spoiler = useSpoiler();

    const selectedRegion = regions.find((region) => region.id === selectedRegionId);
    const selectedMark = marks.find((mark) => mark.id === selectedMarkId);

    // 위치를 찍으면 입력 폼이 보이도록 화면을 옮긴다.
    useEffect(() => {
        if (draft && formRef.current) {
            formRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }, [draft]);

    // 지도 클릭: 추가 모드일 때 클릭한 지점이 지도의 몇 % 위치인지 계산한다. (8장 이벤트 객체)
    const handleMapClick = (event) => {
        if (!addMode) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        setDraft({ x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 });
    };

    const handleToggleAddMode = () => {
        setAddMode(!addMode);
        setDraft(null);
    };

    const handleSaveMark = (values) => {
        const newMark = { id: Date.now(), x: draft.x, y: draft.y, ...values };
        setMarks([...marks, newMark]);
        setSelectedMarkId(newMark.id);
        setShowMarks(true);
        setDraft(null);
        setAddMode(false);
    };

    const handleDeleteMark = (id) => {
        setMarks(marks.filter((mark) => mark.id !== id));
        if (selectedMarkId === id) setSelectedMarkId(null);
    };

    const handleSelectRegion = (id) => {
        setSelectedRegionId(id === selectedRegionId ? null : id);
    };

    // 스포일러를 모두 열었을 때만 특별한 생명체를 마크 대상으로 고를 수 있다.
    const creatureOptions = spoiler.showAll ? creatures : creatures.filter((creature) => !creature.spoiler);
    const itemOptions = [...items, ...foods];

    const selectedMarkTarget = selectedMark && selectedMark.targetKey ? findByKey(selectedMark.targetKey) : null;

    return (
        <>
            <PageHeader
                eyebrow="월드 맵"
                title="인터랙티브 전체 월드 맵"
                desc="구역 이름을 누르면 그곳에 나오는 생명체와 아이템을 볼 수 있습니다. '마크 추가'를 켜고 지도를 누르면 나만의 마크를 남길 수 있습니다."
            />

            <section className="panel map-toolbar">
                <div className="filter-group" role="group" aria-label="지도 확대와 축소">
                    <span className="filter-label">확대</span>
                    <div className="filter-buttons">
                        <button type="button" className="chip-btn" disabled={zoom <= ZOOM_MIN} onClick={() => setZoom(zoom - ZOOM_STEP)} aria-label="축소">−</button>
                        <span className="zoom-value" aria-live="polite">{zoom}%</span>
                        <button type="button" className="chip-btn" disabled={zoom >= ZOOM_MAX} onClick={() => setZoom(zoom + ZOOM_STEP)} aria-label="확대">+</button>
                        <button type="button" className="chip-btn" onClick={() => setZoom(ZOOM_MIN)}>화면에 맞춤</button>
                    </div>
                </div>

                <div className="filter-group" role="group" aria-label="지도 표시 설정">
                    <span className="filter-label">표시</span>
                    <div className="filter-buttons">
                        <button type="button" className={showRegions ? 'chip-btn is-active' : 'chip-btn'} aria-pressed={showRegions} onClick={() => setShowRegions(!showRegions)}>구역</button>
                        <button type="button" className={showMarks ? 'chip-btn is-active' : 'chip-btn'} aria-pressed={showMarks} onClick={() => setShowMarks(!showMarks)}>
                            내 마크<span className="chip-count">{marks.length}</span>
                        </button>
                        <button type="button" className={darkMap ? 'chip-btn is-active' : 'chip-btn'} aria-pressed={darkMap} onClick={() => setDarkMap(!darkMap)}>어두운 지도</button>
                        <button type="button" className={spoiler.showAll ? 'chip-btn is-active' : 'chip-btn'} aria-pressed={spoiler.showAll} onClick={spoiler.toggleAll}>스포일러 보기</button>
                    </div>
                </div>

                <button type="button" className={addMode ? 'btn btn-primary is-on' : 'btn btn-primary'} aria-pressed={addMode} onClick={handleToggleAddMode}>
                    {addMode ? '마크 추가 끝내기' : '＋ 마크 추가'}
                </button>
            </section>

            {addMode && (
                <p className="map-hint" role="status">
                    {draft ? '오른쪽(아래) 입력 폼에서 마크 내용을 정한 뒤 저장하세요.' : '지도에서 마크를 남길 위치를 누르세요.'}
                </p>
            )}

            <div className="map-layout">
                <div className="map-area">
                    <div className="map-viewport">
                        <div
                            ref={canvasRef}
                            className={'map-canvas' + (addMode ? ' is-adding' : '') + (darkMap ? ' is-dark' : '')}
                            style={{ width: zoom + '%' }}
                            onClick={handleMapClick}
                        >
                            <img src="rainworld/ui/world-map.png" alt="레인월드 전체 월드 맵" className="map-image" draggable="false" />

                            {/* 구역 표시 */}
                            {showRegions && regions.map((region) => (
                                <button
                                    key={region.id}
                                    type="button"
                                    className={region.id === selectedRegionId ? 'map-pin region-pin is-active' : 'map-pin region-pin'}
                                    style={{ left: region.x + '%', top: region.y + '%' }}
                                    aria-pressed={region.id === selectedRegionId}
                                    onClick={() => handleSelectRegion(region.id)}
                                >
                                    {region.name}
                                    <span className="pin-count">{region.creatures.length}</span>
                                </button>
                            ))}

                            {/* 내가 추가한 마크 */}
                            {showMarks && marks.map((mark) => (
                                <button
                                    key={mark.id}
                                    type="button"
                                    className={'map-pin user-pin type-' + mark.type + (mark.id === selectedMarkId ? ' is-active' : '')}
                                    style={{ left: mark.x + '%', top: mark.y + '%' }}
                                    aria-label={markTypeOf(mark).label + ' 마크: ' + markTitle(mark)}
                                    onClick={() => setSelectedMarkId(mark.id === selectedMarkId ? null : mark.id)}
                                >
                                    <span className="user-pin-dot" aria-hidden="true">{markTypeOf(mark).short}</span>
                                    <span className="user-pin-label">{markTitle(mark)}</span>
                                </button>
                            ))}

                            {/* 방금 찍은 위치 */}
                            {draft && (
                                <span className="map-pin draft-pin" style={{ left: draft.x + '%', top: draft.y + '%' }} aria-hidden="true" />
                            )}
                        </div>
                    </div>
                    <p className="map-note">지도가 화면보다 크면 지도 안에서 스크롤해 둘러볼 수 있습니다.</p>
                </div>

                <aside className="map-side">
                    {draft && (
                        <div className="panel" ref={formRef}>
                            <MarkForm
                                creatureOptions={creatureOptions}
                                itemOptions={itemOptions}
                                onSave={handleSaveMark}
                                onCancel={() => setDraft(null)}
                            />
                        </div>
                    )}

                    {selectedMark && (
                        <div className="panel">
                            <h3 className="side-title">선택한 마크</h3>
                            <p className="mark-line">
                                <span className={'mark-badge type-' + selectedMark.type}>{markTypeOf(selectedMark).label}</span>
                                <strong>{markTitle(selectedMark)}</strong>
                            </p>
                            {selectedMarkTarget && selectedMark.memo !== '' && <p className="mark-memo">{selectedMark.memo}</p>}
                            <div className="form-actions">
                                {selectedMarkTarget && (
                                    <button type="button" className="btn btn-primary" onClick={() => onOpenEntry(selectedMarkTarget)}>
                                        상세 페이지 열기
                                    </button>
                                )}
                                <button type="button" className="btn btn-danger" onClick={() => handleDeleteMark(selectedMark.id)}>
                                    마크 삭제
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="panel">
                        {selectedRegion ? (
                            <>
                                <h3 className="side-title">
                                    {selectedRegion.name} <small>{selectedRegion.en}</small>
                                </h3>
                                {selectedRegion.desc !== '' && <p className="mark-memo">{selectedRegion.desc}</p>}

                                <h4 className="side-sub">출몰 생명체</h4>
                                <div className="element-list">
                                    {selectedRegion.creatures.map((id) => {
                                        const creature = findEntry('creature', id);
                                        const key = entryKey(creature);
                                        return (
                                            <ElementChip
                                                key={key}
                                                entry={creature}
                                                hidden={creature.spoiler && !spoiler.isOpen(key)}
                                                onReveal={() => spoiler.toggle(key)}
                                                onOpen={onOpenEntry}
                                            />
                                        );
                                    })}
                                </div>

                                <h4 className="side-sub">아이템·음식</h4>
                                {selectedRegion.items.length + selectedRegion.foods.length === 0 ? (
                                    <p className="placeholder">등록된 아이템이 아직 없습니다.</p>
                                ) : (
                                    <div className="element-list">
                                        {selectedRegion.items.map((id) => (
                                            <ElementChip key={'item-' + id} entry={findEntry('item', id)} onOpen={onOpenEntry} />
                                        ))}
                                        {selectedRegion.foods.map((id) => (
                                            <ElementChip key={'food-' + id} entry={findEntry('food', id)} onOpen={onOpenEntry} />
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                <h3 className="side-title">구역 정보</h3>
                                <p className="placeholder">지도에서 구역 이름을 누르면 그 구역의 생명체와 아이템이 여기에 표시됩니다.</p>
                            </>
                        )}
                    </div>

                    <div className="panel">
                        <h3 className="side-title">내 마크 <small>{marks.length}개</small></h3>
                        {marks.length === 0 ? (
                            <p className="placeholder">아직 추가한 마크가 없습니다. '마크 추가'를 누른 뒤 지도를 눌러 보세요.</p>
                        ) : (
                            <ul className="mark-list">
                                {marks.map((mark) => (
                                    <li key={mark.id} className={mark.id === selectedMarkId ? 'is-active' : undefined}>
                                        <button type="button" className="mark-item" onClick={() => setSelectedMarkId(mark.id)}>
                                            <span className={'mark-badge type-' + mark.type}>{markTypeOf(mark).label}</span>
                                            <span className="mark-item-title">{markTitle(mark)}</span>
                                        </button>
                                        <button type="button" className="mark-delete" aria-label={markTitle(mark) + ' 마크 삭제'} onClick={() => handleDeleteMark(mark.id)}>
                                            삭제
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </aside>
            </div>
        </>
    );
}

export default MapPage;
