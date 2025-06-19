"use client";

import { useState } from "react";
import { School, BadgeCheck } from "lucide-react";
import Button2 from "@/componets/Button2";
import ProgressIndicator from "@/componets/ProgressIndicator";


const subjects = [
  "English",
  "Chichewa",
  "Mathematics",
  "Biology",
  "Physical Science",
  "Agriculture",
  "Geography",
  "History",
  "Bible Knowledge",
  "Social and Development Studies",
  "Computer Studies",
  "Home Economics",
  "Clothing and Textiles",
  "Woodwork",
  "Metalwork",
  "Technical Drawing",
  "French",
  "Life Skills",
  "Chemistry",
];

const grades = ["1", "2", "3", "4", "5", "6", "7","8","9"];

export default function SubjectSelectionForm() {
  const [form, setForm] = useState({
    subject1: "",
    subject1Grade: "",
    subject2: "",
    subject2Grade: "",
    subject3: "",
    subject3Grade: "",
    subject4: "",
    subject4Grade: "",
    subject5: "",
    subject5Grade: "",
    subject6: "",
    subject6Grade: "",
    subject7: "",
    subject7Grade: "",
    subject8: "",
    subject8Grade: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
    <ProgressIndicator currentStep={5} />
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow-md">
      <h2 className="text-2xl text-green-900 flex justify-center font-bold mb-6">Subjects and Grades</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Array.from({ length: 8 }, (_, i) => {
          const num = i + 1;
          return (
            <div key={num}>
              {/* Subject Dropdown */}
              <label className="block font-semibold mb-1 text-gray-600">
                Subject {num}
              </label>
              <div className="relative mb-4">
                <School className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  id={`subject${num}`}
                  name={`subject${num}`}
                  value={form[`subject${num}` as keyof typeof form]}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-green-800 rounded"
                >
                  <option value="">Select subject</option>
                  {subjects.map((subj) => (
                    <option key={subj} value={subj}>{subj}</option>
                  ))}
                </select>
              </div>

              {/* Grade Dropdown */}
              <label className="block font-semibold mb-1 text-gray-600">
                Grade for Subject {num}
              </label>
              <div className="relative mb-4">
                <BadgeCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  id={`subject${num}Grade`}
                  name={`subject${num}Grade`}
                  value={form[`subject${num}Grade` as keyof typeof form]}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-green-800 rounded"
                >
                  <option value="">Select grade</option>
                  {grades.map((grade) => (
                    <option key={grade} value={grade}>{grade}</option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
      </div>
      <Button2 />
    </div>

    </>
  );
}
