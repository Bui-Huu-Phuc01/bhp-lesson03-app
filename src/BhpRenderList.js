import React from "react";

function BhpRenderList() {
    const students = [
        { id: 1, name: "Nguyễn Văn A", age: 20, subject: "ReactJS" },
        { id: 2, name: "Trần Thị B", age: 21, subject: "NodeJS" },
        { id: 3, name: "Lê Văn C", age: 22, subject: "Java" },
        { id: 4, name: "Phạm Thị D", age: 19, subject: "C#" },
        { id: 5, name: "Hoàng Văn E", age: 23, subject: "Python" },
    ];

    return (
        <div style={{ border: "2px solid orange", padding: "10px", borderRadius: "8px" }}>
            <h2>📋 Danh sách sinh viên</h2>
            <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
                <thead>
                    <tr style={{ backgroundColor: "#f2f2f2" }}>
                        <th>ID</th>
                        <th>Họ và tên</th>
                        <th>Tuổi</th>
                        <th>Môn học</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((sv) => (
                        <tr>
                            <td>{sv.id}</td>
                            <td>{sv.name}</td>
                            <td>{sv.age}</td>
                            <td>{sv.subject}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default BhpRenderList;
