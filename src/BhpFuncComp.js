import React from 'react';

function BhpFuncComp(props) {
    return (
        <div style={{ border: "2px solid blue", padding: "10px", borderRadius: "8px" }}>
            <h2>📌 Đây là Function Component</h2>
            <p><b>Họ và tên:</b> {props.name}</p>
            <p><b>Tuổi:</b> {props.age}</p>
            <p><b>Môn học:</b> {props.subject}</p>
        </div>
    );
}

export default BhpFuncComp;
