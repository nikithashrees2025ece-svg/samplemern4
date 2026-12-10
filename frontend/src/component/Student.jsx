
import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Student = () => {
    const navigate = useNavigate();

    const StudentList = [
        { SId: 1, StudentName: "Nikitha" },
        { SId: 2, StudentName: "Uma" },
        { SId: 3, StudentName: "Ela" }
    ]

    const handleClick = (id) => {
        navigate(`${id}`)
    }

    return (
        <div>
            {StudentList.map((student) => (
                <button
                    key={student.SId}
                    onClick={() => handleClick(student.SId)}
                >
                    {student.StudentName}
                </button>
            ))}
            <Outlet />
        </div>
    )
}

export default Student
