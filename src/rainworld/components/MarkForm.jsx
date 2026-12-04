import React, { useState } from 'react';
import { entryKey } from '../data/entries';

export const MARK_TYPES = [
    { value: 'creature', label: '생명체', short: '생' },
    { value: 'item', label: '아이템', short: '아' },
    { value: 'memo', label: '메모/핀', short: '핀' },
];

// 지도에 새 마크를 등록하는 입력 폼 (11장 제어 컴포넌트, 여러 개의 입력 다루기)
//   creatureOptions, itemOptions : 고를 수 있는 생명체·아이템 목록
//   onSave(값), onCancel()       : 저장/취소를 부모에게 알린다 (12장 state 끌어올리기)
function MarkForm({ creatureOptions, itemOptions, onSave, onCancel }) {
    const [type, setType] = useState('creature');
    const [targetKey, setTargetKey] = useState(entryKey(creatureOptions[0]));
    const [memo, setMemo] = useState('');

    // 종류를 바꾸면 대상 선택도 그 종류의 첫 항목으로 맞춘다.
    const handleTypeChange = (event) => {
        const nextType = event.target.value;
        setType(nextType);
        if (nextType === 'creature') setTargetKey(entryKey(creatureOptions[0]));
        if (nextType === 'item') setTargetKey(entryKey(itemOptions[0]));
        if (nextType === 'memo') setTargetKey('');
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        onSave({ type: type, targetKey: targetKey, memo: memo.trim() });
    };

    const options = type === 'creature' ? creatureOptions : itemOptions;

    return (
        <form className="mark-form" onSubmit={handleSubmit}>
            <h3 className="side-title">새 마크 등록</h3>

            <label className="field">
                <span>마크 종류</span>
                <select value={type} onChange={handleTypeChange}>
                    {MARK_TYPES.map((markType) => (
                        <option key={markType.value} value={markType.value}>{markType.label}</option>
                    ))}
                </select>
            </label>

            {type !== 'memo' && (
                <label className="field">
                    <span>{type === 'creature' ? '생명체' : '아이템'}</span>
                    <select value={targetKey} onChange={(event) => setTargetKey(event.target.value)}>
                        {options.map((option) => (
                            <option key={entryKey(option)} value={entryKey(option)}>{option.name}</option>
                        ))}
                    </select>
                </label>
            )}

            <label className="field">
                <span>메모 {type === 'memo' ? '' : '(선택)'}</span>
                <input
                    type="text"
                    value={memo}
                    maxLength={40}
                    placeholder="예: 은신처 근처, 조심할 것"
                    onChange={(event) => setMemo(event.target.value)}
                />
            </label>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">저장</button>
                <button type="button" className="btn" onClick={onCancel}>취소</button>
            </div>
        </form>
    );
}

export default MarkForm;
