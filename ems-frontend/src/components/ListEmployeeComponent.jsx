import React, {useEffect, useState} from 'react'
import { listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom';
import { deleteEmployee } from '../services/EmployeeService';

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([])
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();

    }, [])

    const getAllEmployees = () => {
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch(error => {
            console.error(error);
        })
    }

    const addNewEmployee = () => {
        navigate('/add-employee');
    }

    const updateEmployee = (id) => {
        navigate(`/edit-employee/${id}`);
    }

    const removeEmployee = (id) => {
        deleteEmployee(id).then((response) => {
            getAllEmployees();
        }).catch(error => {
            console.error(error);
        });
    }

  return (
    <div className='container'>

        <h2 className='text-center'>List of Employees</h2>
        <button className='btn btn-dark mb-2' onClick={addNewEmployee}>Add Employee</button>
        <table className='table table-striped table-bordered'>
            <thead className='text-center'>
                <tr>
                    <th>
                        Employee id
                    </th>
                    <th>
                        Employee First Name
                    </th>
                    <th>
                        Employee Last Name
                    </th>
                    <th>
                        Employee Email
                    </th>
                    <th>
                        Actions
                    </th>
                </tr>
            </thead>
            <tbody>
                {
                    employees.map(emp =>
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.firstName}</td>
                        <td>{emp.lastName}</td>
                        <td>{emp.email}</td>
                        <td className='text-center'>
                            <button className='btn btn-outline-success' onClick={() => updateEmployee(emp.id)}>Update</button>
                            &nbsp;
                            <button className='btn btn-outline-danger' onClick={() => removeEmployee(emp.id)}>Delete</button>
                        </td>
                    </tr>)
                }
            </tbody>
        </table>
    </div>
  )
}

export default ListEmployeeComponent
