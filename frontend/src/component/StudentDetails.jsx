
import React from 'react'
import { useParams } from 'react-router-dom'

const StudentDetails = () => {

    const { id } = useParams();

    const StudentDetail = [
        { SId: 1, StudentName: "Nikitha", Department: "ECE" },
        { SId: 2, StudentName: "Uma", Department: "CSE" },
        { SId: 3, StudentName: "Ela", Department: "IT" }
    ]

    const student = StudentDetail.filter(
        (student) => Number(id) === student.SId
    )

    return (
        <div>
            {student.map((s) => (
                <React.Fragment key={s.SId}>
                    <h1>Student Details of {id}</h1>
                    <p>Student Name: {s.StudentName}</p>
                    <p>Department: {s.Department}</p>
                </React.Fragment>
            ))}
        </div>
    )
}

export default StudentDetails
