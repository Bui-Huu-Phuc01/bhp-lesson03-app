import React, { Component } from 'react';

class BhpClassComp extends Component {
    constructor(props) {
        super(props);
        this.state = {
            university: "Đại học Nguyễn Trãi ",
            lastname: " Bùi Hữu Phúc ",
            marks: [
                { " toán ": "10" },
            ],
            year: 2025


        };
    }

    render() {
        return (
            <div style={{ border: "2px solid green", padding: "10px", borderRadius: "8px" }}>
                <h2>Demo Class Component</h2>
                <p><b>Họ và tên:</b> {this.props.name}</p>
                <p><b>Tuổi:</b> {this.props.age}</p>
                <p><b>Môn học:</b> {this.props.subject}</p>
                <hr />
                <p><b>Trường:</b> {this.state.university}</p>
                <p><b>Năm:</b> {this.state.year}</p>
                <div>
                    <h3> Đọc dữ liệu từ state </h3>
                </div>
            </div>
        );
    }
}

export default BhpClassComp;
