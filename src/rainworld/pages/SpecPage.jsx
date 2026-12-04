import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import specs, { SPEC_TABS } from '../data/specs';

// 시스템 사양: 최소 사양과 권장 사양을 탭으로 전환한다.
function SpecPage() {
    const [tab, setTab] = useState('minimum');
    const other = tab === 'minimum' ? 'recommended' : 'minimum';

    return (
        <>
            <PageHeader
                eyebrow="시스템 사양"
                title="PC 시스템 사양"
                desc="Rain World를 실행하는 데 필요한 사양입니다. 탭을 눌러 최소 사양과 권장 사양을 전환해 보세요."
            />

            <section className="panel">
                <div className="tabs" role="tablist" aria-label="사양 종류">
                    {SPEC_TABS.map((item) => (
                        <button
                            key={item.value}
                            type="button"
                            role="tab"
                            id={'tab-' + item.value}
                            aria-selected={tab === item.value}
                            aria-controls="spec-panel"
                            className={tab === item.value ? 'tab is-active' : 'tab'}
                            onClick={() => setTab(item.value)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <div id="spec-panel" role="tabpanel" aria-labelledby={'tab-' + tab} className="table-wrap">
                    <table className="spec-table">
                        <caption className="sr-only">
                            {tab === 'minimum' ? '최소 사양' : '권장 사양'}
                        </caption>
                        <thead>
                            <tr>
                                <th scope="col">항목</th>
                                <th scope="col">{tab === 'minimum' ? '최소 사양' : '권장 사양'}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {specs[tab].map((row, index) => (
                                <tr
                                    key={row.label}
                                    className={row.value !== specs[other][index].value ? 'is-diff' : undefined}
                                >
                                    <th scope="row">{row.label}</th>
                                    <td>{row.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="note">
                    색으로 표시된 줄은 최소 사양과 권장 사양이 서로 다른 항목입니다. Steam 상점 페이지에 기재된
                    Windows 사양을 기준으로 정리했습니다.
                </p>
            </section>
        </>
    );
}

export default SpecPage;
