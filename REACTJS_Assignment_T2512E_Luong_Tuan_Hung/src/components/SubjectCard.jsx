import React from "react";

const SubjectCard = ({ subject }) => {
    return (
        <div style={{ border: "1px solid #ddd", padding: "16px" }}>
            <img src={subject.image} alt={subject.subject} width="100%" />
            <h3 style={{ color: "orange" }}>{subject.subject}</h3>
            <p>{subject.description}</p>
        </div>
    );
};

export default SubjectCard;