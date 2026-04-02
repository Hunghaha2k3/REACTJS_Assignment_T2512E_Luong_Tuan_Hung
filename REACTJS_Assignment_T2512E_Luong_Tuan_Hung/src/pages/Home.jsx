import React from "react";
import objects from "../data/objects.json";
import subjects from "../data/subjects.json";
import ObjectCard from "../components/ObjectCard";
import SubjectCard from "../components/SubjectCard";

const Home = () => {
    return (
        <div style={{ padding: "20px" }}>

            {/* SECTION 1 */}
            <h2 style={{ textAlign: "center" }}>
                SHOULD WHO LEARN PROGRAMMING IN FPT APTECH?
            </h2>

            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
                {objects.map((item) => (
                    <ObjectCard key={item.id} item={item} />
                ))}
            </div>

            {/* SECTION 2 */}
            <h2 style={{ textAlign: "center", marginTop: "40px" }}>
                OUR SUBJECTS
            </h2>

            <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
                {subjects.map((sub) => (
                    <SubjectCard key={sub.id} subject={sub} />
                ))}
            </div>
        </div>
    );
};

export default Home;