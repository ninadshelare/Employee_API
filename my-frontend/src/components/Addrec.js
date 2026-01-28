import React from 'react';
import axios from "axios";

export default class Addrec extends React.Component {

  constructor() {
    super();
    this.x1 = React.createRef();
    this.x2 = React.createRef();
    this.x3 = React.createRef();
    this.x4 = React.createRef();
    this.x5 = React.createRef();
    this.x6 = React.createRef();
    this.x7 = React.createRef();
    this.x8 = React.createRef();
  }

  handleSubmit = () => {

    const data = {
      employeeId: this.x1.current.value,
      name: this.x2.current.value,
      job: this.x3.current.value,
      managerID: this.x4.current.value,
      date: this.x5.current.value,
      salary: parseFloat(this.x6.current.value),
      commission: this.x7.current.value === "" ? null : parseFloat(this.x7.current.value),
      departmentId: parseInt(this.x8.current.value)
    };

    console.log("Sending:", data);

    axios.post("http://localhost:5234/api/hrms", data)
      .then(res => {
        console.log("Saved:", res.data);
        alert("User Added Successfully!");
      })
      .catch(err => console.log("Error:", err));
  }

  render() {
    return (
      <div className='container'>
        <h1>Add Into API</h1>

        <input ref={this.x1} type="text" placeholder="employeeId" /><br />
        <input ref={this.x2} type="text" placeholder="name" /><br />
        <input ref={this.x3} type="text" placeholder="job" /><br />
        <input ref={this.x4} type="text" placeholder="managerID" /><br />
        <input ref={this.x5} type="date" placeholder="date" /><br />
        <input ref={this.x6} type="number" placeholder="salary" /><br />
        <input ref={this.x7} type="number" placeholder="commission" /><br />
        <input ref={this.x8} type="number" placeholder="departmentId" /><br />

        <button onClick={this.handleSubmit}>Save User</button>
      </div>
    );
  }
}
