import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Chatbot from "./chatbot.jsx";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ScholarshipCard from "./components/ScholarshipCard";
import { scholarshipsData } from "./data/scholarships";

export default function App() {
  const [user, setUser] = useState(null);
  const [matchedScholarships, setMatchedScholarships] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("scholarship_user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      runMatching(parsedUser);
    }
  }, []);

  const runMatching = (userData) => {
    const userGpa = parseFloat(userData.gpa) || 0;
    const results = scholarshipsData.filter(
      (item) =>
        userGpa >= item.gpaMin &&
        (item.field === "Any" || item.field === userData.field)
    );
    setMatchedScholarships(results);
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    runMatching(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("scholarship_user");
    setUser(null);
    setMatchedScholarships([]);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      <Navbar user={user} onLogout={handleLogout} />
      <div className="max-w-4xl mx-auto px-4 mt-8">
        <Routes>
          {/* Main Dashboard Route */}
          <Route
            path="/"
            element={
              user ? (
                <div>
                  <div className="mb-8 bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

                    <h2 className="text-2xl font-black tracking-tight">
                      Welcome back, {user.name}! 👋
                    </h2>
                    <p className="text-emerald-100 text-sm mt-2 max-w-xl">
                      Here are the scholarships customized according to your
                      profile in{" "}
                      <span className="font-bold underline">{user.field}</span>{" "}
                      with a GPA of{" "}
                      <span className="font-bold underline">{user.gpa}</span>.
                    </p>
                  </div>

                  {/* Gemini AI Chatbot */}
                  <div className="mb-8">
                    <Chatbot />
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-slate-800">
                      Matched Scholarships
                    </h3>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-full">
                      {matchedScholarships.length} Available
                    </span>
                  </div>

                  {matchedScholarships.length === 0 ? (
                    <div className="bg-white p-8 rounded-2xl border border-emerald-100 text-center text-slate-500 shadow-sm">
                      <p className="text-lg font-semibold text-slate-700 mb-1">
                        No matches found right now.
                      </p>
                      <p className="text-sm">
                        Try updating your GPA or field of study in a new account
                        to see matches.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {matchedScholarships.map((s) => (
                        <ScholarshipCard key={s.id} scholarship={s} />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* Dedicated /ai route (login ke bina bhi khulta hai) */}
          <Route path="/ai" element={<Chatbot />} />

          <Route
            path="/login"
            element={<Login onLoginSuccess={handleLoginSuccess} />}
          />
          <Route
            path="/signup"
            element={<Signup onLoginSuccess={handleLoginSuccess} />}
          />
        </Routes>
      </div>
    </div>
  );
}