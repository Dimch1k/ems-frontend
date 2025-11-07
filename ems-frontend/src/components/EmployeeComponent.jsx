import React, { use, useEffect } from 'react'
import { useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeComponent = () => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();

    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: ''
    })

    useEffect(() => {
        if (id) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => {
                console.error(error);
            });
        }
    }, [id]);

    function saveOrUpdateEmployee(e) {
        e.preventDefault();
        const employee = { firstName, lastName, email };
        console.log(employee);

        if (!validateInput()) {
            return;
        }

        if (id) {
            updateEmployee(id, employee).then((response) => {
                console.log("Employee updated successfully", response.data);
                navigate('/employees');
            }).catch(error => {
                console.error("Something went wrong", error);
                if (error.response && error.response.data) {
                    const newErrors = {...errors};
                    newErrors.email = error.response.data.message || 'Employee with such Email already exists';
                    setErrors(newErrors);
                }
            });
        } else {
            createEmployee(employee).then((response) => {
                console.log("Employee added successfully", response.data);
                navigate('/employees');
            }).catch(error => {
                console.error("Something went wrong", error);
                if (error.response && error.response.data) {
                    const newErrors = {...errors};
                    newErrors.email = error.response.data.message || 'Employee with such Email already exists';
                    setErrors(newErrors);
                }
            });
        }
    }

    function validateInput() {
        let isValid = true;
        const newErrors = {... errors};

        if (!firstName) {
            newErrors.firstName = 'First Name is required';
            isValid = false;
        }
        if (!lastName) {
            newErrors.lastName = 'Last Name is required';
            isValid = false;
        }
        if (!email) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Please enter a valid email address';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    }

    function pageTitle() {
        if (id) {
            return <h2 className='text-center'>Update Employee</h2>;
        } else {
            return <h2 className='text-center'>Add New Employee</h2>;
        }
    }

    function pageButton() {
        if (id) {
            return <button type="submit" className='btn btn-outline-dark' onClick={saveOrUpdateEmployee}>Update Employee</button>;
        } else {
            return <button type="submit" className='btn btn-outline-dark' onClick={saveOrUpdateEmployee}>Add Employee</button>;
        }
    }

  return (
    <div className='container'>
        <br/>
        <div className='row'>
            <div className='card col-md-6 offset-md-3 offset-md-3'>
                {pageTitle()}
                <div className='card-body'>
                    <form>
                        <div className='form-group mb-2'>
                            <label className={`form-label ${errors.firstName ? 'is-invalid' : ''}`}>First Name</label>
                            <input type="text" placeholder='Enter First Name' className='form-control' value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                            { errors.firstName && <div className="invalid-feedback">{errors.firstName}</div> }
                        </div>
                        <div className='form-group mb-2'>
                            <label className={`form-label ${errors.lastName ? 'is-invalid' : ''}`}>Last Name</label>
                            <input type="text" placeholder='Enter Last Name' className='form-control' value={lastName} onChange={(e) => setLastName(e.target.value)} />
                            { errors.lastName && <div className="invalid-feedback">{errors.lastName}</div> }
                        </div>
                        <div className='form-group mb-2'>
                            <label className={`form-label ${errors.email ? 'is-invalid' : ''}`}>Email</label>
                            <input type="email" placeholder='Enter Email' className='form-control' value={email} onChange={(e) => setEmail(e.target.value)} />
                            { errors.email && <div className="invalid-feedback">{errors.email}</div> }
                        </div>
                        
                        <br/>
                        <div className='text-center'>
                            {pageButton()}
                            &nbsp;
                            <button type="submit" className='btn btn-outline-dark' onClick={() => navigate('/employees')}>Back</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EmployeeComponent