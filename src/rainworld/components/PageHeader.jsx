import React from 'react';

// 각 페이지 맨 위의 제목 영역. 오른쪽에 들어갈 내용은 children 으로 받는다. (13장 합성)
function PageHeader({ eyebrow, title, desc, children }) {
    return (
        <div className="page-header">
            <div>
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h1 className="page-title">{title}</h1>
                {desc && <p className="page-desc">{desc}</p>}
            </div>
            {children && <div className="page-header-side">{children}</div>}
        </div>
    );
}

export default PageHeader;
