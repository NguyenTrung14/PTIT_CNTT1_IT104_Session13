import React, { useState } from "react";
import "./Todolist.css";

interface Todo {
  id: number;
  name: string;
  assign: string;
  status: boolean;
  created_at: Date;
}

const formatDate = (date: Date): string => {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();

  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");

  return `${dd}/${mm}/${yyyy} ${hh}:${min}:${ss}`;
};

const Todolist: React.FC = () => {
  const [todos] = useState<Todo[]>([
    {
      id: 1,
      name: "Thiết kế giao diện Header",
      assign: "Nguyễn Văn A",
      status: false,
      created_at: new Date("2024-03-21T13:12:12"),
    },
    {
      id: 2,
      name: "Thiết kế giao diện Footer",
      assign: "Nguyễn Văn B",
      status: true,
      created_at: new Date("2024-03-21T15:10:50"),
    },
  ]);

  return (
    <div className="container mt-4">
      <h2>Danh sách công việc</h2>
      <table className="table">
        <thead className="thead">
          <tr>
            <th scope="col">STT</th>
            <th scope="col">Tên công việc</th>
            <th scope="col">Người thực hiện</th>
            <th scope="col">Trạng thái</th>
            <th scope="col">Thời gian tạo</th>
            <th scope="col">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo, index) => (
            <tr key={todo.id}>
              <td>{index + 1}</td>
              <td>{todo.name}</td>
              <td>{todo.assign}</td>
              <td>
                {todo.status ? (
                  <span className="badge bg-success">Hoàn thành</span>
                ) : (
                  <span className="badge bg-danger">Chưa hoàn thành</span>
                )}
              </td>
              <td>{formatDate(todo.created_at)}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2">Sửa</button>
                <button className="btn btn-danger btn-sm">Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Todolist;
