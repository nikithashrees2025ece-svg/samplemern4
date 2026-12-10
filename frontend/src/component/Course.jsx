
import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button';
const Course = () => {
    const navigate = useNavigate();

    const CourseList = [
        { CId: 1, CourseName: "JavaScript" },
        { CId: 2, CourseName: "MERN" },
        { CId: 3, CourseName: "JAVA" }
    ]

    const handleClick = (id) => {
        navigate(`${id}`)
    }

    return (
        <div>
            {CourseList.map((course) => (
                <button variant='link'
                    key={course.CId}
                    onClick={() => handleClick(course.CId)}
                >
                    {course.CourseName}
                </button>
            ))}
            <Outlet />
        </div>
    )
}

export default Course
