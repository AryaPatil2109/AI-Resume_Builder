import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ⭐ Correct category → image mapping
const templateImageMap = {
    "Accountant Intern": "/Accountant.jpg",
    "Bar Manager": "/BarManager.jpeg",
    "Bartender": "/BanquetBartender.webp",
    "Civil Engineering": "/CivilEngineering.jpeg",
    "Coaching": "/CoachingResume.jpeg",
    "Event Manager": "/EventManager.jpeg",
    "High School": "/HighSchool.jpeg",
    "Mid Career": "/MidCareer.webp",
    "Mid Level Software Developer": "/MidLevelSoftware.jpeg",
    "New Grad Nursing": "/NewGradNursing.jpeg",
    "Physician": "/Physician.webp",
    "Project Manager": "/ProjectManager.webp",
    "Sales Associate": "/SalesAssociateResume.webp",
    "Senior Cybersecurity": "/SeniorCybersecurity.webp",
    "Teacher": "/TeacherResume.webp",
    "Technology Executive": "/TechnologyExecutive.webp",
};

const categories = Object.keys(templateImageMap);

const JobCategoryTemplates = () => {
    const [selected, setSelected] = useState("High School");
    const navigate = useNavigate();

    const getResumeImageSrc = () => templateImageMap[selected];

    const handleTemplateSelect = (templateName) => {
        // Check if user is logged in
        const isLoggedIn = localStorage.getItem("userToken"); // replace with your auth logic

        if (isLoggedIn) {
            // If logged in, go directly to builder
            navigate(`/builder/${templateName}`);
        } else {
            // If not logged in, go to login page
            navigate("/app");
        }
    };

    return (
        <div id="JCT" className="flex items-center justify-center min-h-screen bg-gray-50 p-8">
            <div className="flex w-full max-w-6xl gap-8 p-8 bg-white rounded-3xl shadow-2xl border border-gray-200">

                {/* LEFT LIST */}
                <div className="w-72 bg-purple-50 p-6 rounded-3xl shadow-inner overflow-auto max-h-[1
                0vh] border border-purple-200">
                    <h2 className="text-xl font-bold mb-6 text-purple-700">Templates</h2>

                    <div className="flex flex-col gap-3">
                        {categories.map((cat) => (
                            <div
                                key={cat}
                                onClick={() => setSelected(cat)}
                                className={`cursor-pointer px-5 py-3 rounded-2xl font-semibold transition-all duration-300
                                    ${selected === cat
                                        ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg scale-105"
                                        : "bg-white text-gray-700 hover:bg-purple-100 hover:text-purple-700 hover:shadow-md"}`}
                            >
                                {cat}
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT IMAGE PREVIEW */}
                <div className="flex-1 bg-white p-10 rounded-3xl shadow-xl border border-purple-200 flex flex-col items-center">
                    <h1 className="text-3xl font-extrabold mb-6 text-purple-600">
                        {selected} Template
                    </h1>

                    <div className="w-full max-w-3xl overflow-hidden rounded-2xl shadow-2xl border border-gray-200">
                        <img
                            src={getResumeImageSrc()}
                            alt={`${selected} preview`}
                            className="w-full object-cover transform hover:scale-105 transition duration-500"
                        />

                        <div className="p-4 text-center">
                            <button
                                onClick={() => handleTemplateSelect(selected)}
                                className="bg-purple-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:bg-purple-700 transition duration-300"
                            >
                                Start with this Template
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default JobCategoryTemplates;
