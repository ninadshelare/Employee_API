
import React from 'react';
import axios from 'axios';

export default class Showrec extends React.Component {
    constructor(){
        super();
        console.log(this);
        this.state={
            apidata:[]
        }
        
    }
    componentDidMount(){
        console.log('call api');
        axios.get('http://localhost:5234/api/hrms/all')
        .then(res=>{
            console.log(res);
            console.log(res.data);
        this.setState({
            apidata:res.data
        })
            
        })
        
    }
    render() {
        return (
            <div className='container'>
                <h1>Show API</h1>
                <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Job</th>
              <th>Manager</th>
              <th>HireDate</th>
              <th>Salary</th>
              <th>Commission</th>
              <th>Department No</th>
            </tr>
          </thead>
            <tbody>
            {this.state.apidata && this.state.apidata.map((e, index) => (
            <tr key={index}>
                <td>{e.employeeId}</td>
                <td>{e.name}</td>
                <td>{e.job}</td>
                <td>{e.managerID  !== null ? e.managerID : "Null" }</td>
                <td>{e.date}</td>
                <td>{e.salary}</td>
                <td>{e.commission !== null ? e.commission : "Null"}</td>
                <td>{e.departmentId}</td>
            </tr>
        ))}
        </tbody>

          </table>
            </div>
        );
    }
}