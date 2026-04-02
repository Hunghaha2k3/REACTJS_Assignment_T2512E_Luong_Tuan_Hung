import React from "react";

const ObjectCard = ({ item }) => {
    return (
        <div style={{ border: "1px solid #ddd", padding: "16px", textAlign: "center" }}>
            <img src={item.image} alt={item.title} width="100%" />
            <h3 style={{ color: "blue" }}>{item.title}</h3>
            <p>{item.description}</p>
        </div>
    );
};

export default ObjectCard;