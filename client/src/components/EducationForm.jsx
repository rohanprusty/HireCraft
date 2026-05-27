import { GraduationCap, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const EducationForm = ({ data, onChange }) => {
  const addEducation = () => {
    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduation_date: "",
      gpa: "",
    };

    onChange([...data, newEducation]);
  };

  const removeEducation = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateEducation = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">
            Education
          </h3>
          <p className="text-sm text-gray-400">Add your educational background</p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-[#ff2b2b]/10 text-[#ff2b2b] rounded-xl hover:bg-[#ff2b2b]/20 border border-[#ff2b2b]/30 transition-all glow-red"
        >
          <Plus size={16} />
          ADD DEGREE
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 bg-black/30 rounded-2xl border border-white/5 border-dashed">
          <GraduationCap className="w-12 h-12 mx-auto mb-3 text-gray-600" />
          <p className="text-gray-400 font-medium">No education added yet.</p>
          <p className="text-sm text-gray-500 mt-1">Add your degree or certification.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {data.map((education, index) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={index}
                className="p-5 bg-black/40 border border-white/10 rounded-2xl space-y-4 relative group"
              >
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <h4 className="text-[#ff2b2b] font-bold text-sm tracking-wider uppercase">Education #{index + 1}</h4>
                  <button
                    onClick={() => removeEducation(index)}
                    className="p-1.5 text-gray-500 hover:text-[#ff2b2b] hover:bg-[#ff2b2b]/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Institution</label>
                    <input
                      value={education.institution || ""}
                      onChange={(e) =>
                        updateEducation(index, "institution", e.target.value)
                      }
                      type="text"
                      placeholder="e.g. University of California, Berkeley"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Degree</label>
                    <input
                      value={education.degree || ""}
                      onChange={(e) =>
                        updateEducation(index, "degree", e.target.value)
                      }
                      type="text"
                      placeholder="e.g. Bachelor of Science"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Field of Study</label>
                    <input
                      value={education.field || ""}
                      onChange={(e) =>
                        updateEducation(index, "field", e.target.value)
                      }
                      type="text"
                      placeholder="e.g. Computer Science"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Graduation Date</label>
                    <input
                      value={education.graduation_date || ""}
                      onChange={(e) =>
                        updateEducation(index, "graduation_date", e.target.value)
                      }
                      type="month"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white text-sm [color-scheme:dark]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">GPA / Score</label>
                    <input
                      value={education.gpa || ""}
                      onChange={(e) =>
                        updateEducation(index, "gpa", e.target.value)
                      }
                      type="text"
                      placeholder="e.g. 3.8/4.0 (Optional)"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default EducationForm;
