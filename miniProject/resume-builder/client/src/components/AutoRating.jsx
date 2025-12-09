// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function AutoRating({ resumeId, data }) {
//   const [rating, setRating] = useState(0);

//   const calculateAutoRating = () => {
//     if (!data) return;

//     // --- 1) Skill Score ---
//     let skillScore = 0;
//     if (data.skills?.length > 0) {
//       let total = 0;
//       data.skills.forEach((s) => (total += s.level)); // level 0-100
//       skillScore = total / data.skills.length;
//     }

//     // --- 2) Experience Score ---
//     let expScore = Math.min(data.experience * 10, 100);  
//     // 5 years => 50, 10+ years => 100

//     // --- 3) Project Score ---
//     let projectScore = Math.min(data.projects * 20, 100);

//     // --- 4) Certification Score ---
//     let certScore = Math.min(data.certifications * 25, 100);

//     // --- FINAL SCORE (Weighted) ---
//     let finalScore =
//       skillScore * 0.4 +
//       expScore * 0.3 +
//       projectScore * 0.2 +
//       certScore * 0.1;

//     // Convert score → stars
//     let stars =
//       finalScore >= 90
//         ? 5
//         : finalScore >= 75
//         ? 4
//         : finalScore >= 60
//         ? 3
//         : finalScore >= 40
//         ? 2
//         : 1;

//     setRating(stars);

//     // ---- AUTO SAVE TO BACKEND ----
//     axios.post("http://localhost:5000/api/ratings/auto", {
//       resumeId,
//       rating: stars,
//       autoScore: finalScore,
//     });
//   };

//   useEffect(() => {
//     calculateAutoRating();
//   }, [data]);

//   return (
//     <div style={{ width: "300px", padding: "10px" }}>
//       <h3>Automatic Resume Rating</h3>

//       {/* ⭐ Stars */}
//       <div style={{ fontSize: "30px", marginBottom: "10px" }}>
//         {[1, 2, 3, 4, 5].map((star) => (
//           <span
//             key={star}
//             style={{
//               color: star <= rating ? "gold" : "gray",
//               marginRight: "4px",
//               fontWeight: "bold",
//             }}
//           >
//             ★
//           </span>
//         ))}
//       </div>

//       <p>Rating auto-calculated based on:</p>
//       <ul>
//         <li>Skills</li>
//         <li>Experience</li>
//         <li>Projects</li>
//         <li>Certifications</li>
//       </ul>
//     </div>
//   );
// }


import { useState } from "react";
import axios from "axios";

export default function AutoRating({ resumeId, data }) {
  const [autoScore, setAutoScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const calculateAutoScore = () => {
    let score = 0;

    const calc = (items, weight) => (items?.length || 0) * weight;

    score += calc(data.skills, 2);
    score += calc(data.experience, 3);
    score += calc(data.projects, 2);
    score += calc(data.certifications, 1);

    // Max score ~50 → convert to 1–5 rating
    return Math.min(5, Math.round(score / 10));
  };

  const generateAutoRating = async () => {
    setLoading(true);
    const score = calculateAutoScore();
    setAutoScore(score);

    await axios.post("http://localhost:5000/api/ratings/auto", {
      resumeId,
      rating: score,
      autoScore: score,
    });

    setLoading(false);
    alert("Auto-rating saved!");
  };

  return (
    <div className="mt-4 p-3 border rounded bg-gray-50">
      <h3 className="font-medium mb-2">Automatic Resume Rating</h3>

      <button
        onClick={generateAutoRating}
        className="bg-green-600 text-white px-3 py-1 rounded"
        disabled={loading}
      >
        {loading ? "Calculating..." : "Generate Auto Rating"}
      </button>

      {autoScore !== null && (
        <p className="mt-2 font-semibold text-lg">
          ⭐ Auto Score: {autoScore} / 5
        </p>
      )}
    </div>
  );
}
