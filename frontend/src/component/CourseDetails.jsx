
import React from 'react'
import { useParams } from 'react-router-dom'

const CourseDetails = () => {
    const { id } = useParams();

    const CourseDetail = [
        { CId: 1, CourseName: "JavaScript", description: "Programming Language" },
        { CId: 2, CourseName: "MERN", description: "Full stack" },
        { CId: 3, CourseName: "JAVA", description: "Programming Language" }
    ]

    const course = CourseDetail.filter(
        (course) => Number(id) === course.CId
    )

    return (
        <div>
            {course.map((c) => (
                <React.Fragment key={c.CId}>
                    <h1>Course Detail of {id}</h1>
                    <p>Course Name: {c.CourseName}</p>
                    <p>Description: {c.description}</p>
                </React.Fragment>
            ))}
        </div>
    )
}

export default CourseDetails
