import React, { useRef } from 'react';
import axios from 'axios';

export default function AddUser() {

  let x1 = useRef();
  let x2 = useRef();
  let x3 = useRef();
  let x4 = useRef();
  let x5 = useRef();
  let x6 = useRef();
  let x7 = useRef();
  let x8 = useRef();

  function handleSubmit() {

    const data = {
      employeeId: x1.current.value,
      name: x2.current.value,
      job: x3.current.value,
      managerID: x4.current.value,
      date: x5.current.value,
      salary: x6.current.value,
      commission: x7.current.value,
      departmentId: x8.current.value,
    };

    console.log("Sending: ", data);

    axios.post("http://localhost:5234/api/hrms", data)
      .then(res => {
        console.log("Saved:", res.data);
        alert("User Added Successfully!");
      })
      .catch(err => console.log("Error:", err));
  }

  return (
    <div className="container">
      <h1>Add New User</h1>

      <input ref={x1} type="text" placeholder="employeeId" /><br />
      <input ref={x2} type="text" placeholder="name" /><br />
      <input ref={x3} type="text" placeholder="job" /><br />
      <input ref={x4} type="text" placeholder="managerID" /><br />
      <input ref={x5} type="date" placeholder="date" /><br />
      <input ref={x6} type="number" placeholder="salary" /><br />
      <input ref={x7} type="number" placeholder="commission" /><br />
      <input ref={x8} type="number" placeholder="departmentId" /><br />

      <button onClick={handleSubmit}>Save User</button>
    </div>
  );
}
