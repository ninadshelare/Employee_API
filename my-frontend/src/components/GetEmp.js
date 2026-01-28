import React, { useEffect, useState } from 'react'
import axios from 'axios';

export default function GetEmp() {
    let[emp,setemp] = useState([]);
    useEffect(()=>{
        
        axios.get('http://localhost:5234/api/hrms/all')
        .then(res=>{
            console.log(res.data); 
            setemp(res.data);
            
        })
        .catch(err=> console.log(err))
        
    },[])
  return (
    <div class="container">
        <hr/>
        <h2>Employee List</h2>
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
            {emp.map((e, index) => (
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
    
  )
}
