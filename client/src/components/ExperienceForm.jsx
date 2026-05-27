import { Briefcase, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useState } from "react";
import api from "../configs/api";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const ExperienceForm = ({ data, onChange }) => {
  const { token } = useSelector((state) => state.auth);

  const [generatingIndex, setGeneratingIndex] = useState(-1);

  const addExperience = () => {
    const newExperience = {
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      is_current: false,
    };

    onChange([...data, newExperience]);
  };

  const removeExperience = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateExperience = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const generateDescription = async (index) => {
    setGeneratingIndex(index);
    const experience = data[index];
    const prompt = `enhance this job description ${experience.description} for the position of ${experience.position} at ${experience.company}`;

    try {
      const { data } = await api.post(
        "/api/ai/enhanced-job-desc",
        { userContent: prompt },
        { headers: { Authorization: token } }
      );

      updateExperience(index, "description", data.enhancedContent);
      toast.success("Enhanced successfully!", { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
    } catch (error) {
      toast.error(error.message, { style: { background: "#120909", color: "#ff2b2b", border: "1px solid #ff2b2b" } });
    } finally {
      setGeneratingIndex(-1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">
            Professional Experience
          </h3>
          <p className="text-sm text-gray-400">Add your job history</p>
        </div>

        <button
          onClick={addExperience}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-[#ff2b2b]/10 text-[#ff2b2b] rounded-xl hover:bg-[#ff2b2b]/20 border border-[#ff2b2b]/30 transition-all glow-red"
        >
          <Plus size={16} />
          ADD ENTRY
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 bg-black/30 rounded-2xl border border-white/5 border-dashed">
          <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-600" />
          <p className="text-gray-400 font-medium">No work experience added yet.</p>
          <p className="text-sm text-gray-500 mt-1">Initialize your first role to begin tracking.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {data.map((experience, index) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={index}
                className="p-5 bg-black/40 border border-white/10 rounded-2xl space-y-4 relative group"
              >
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <h4 className="text-[#ff2b2b] font-bold text-sm tracking-wider uppercase">Role #{index + 1}</h4>
                  <button
                    onClick={() => removeExperience(index)}
                    className="p-1.5 text-gray-500 hover:text-[#ff2b2b] hover:bg-[#ff2b2b]/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Company</label>
                    <input
                      value={experience.company || ""}
                      onChange={(e) =>
                        updateExperience(index, "company", e.target.value)
                      }
                      type="text"
                      placeholder="e.g. Google"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Position</label>
                    <input
                      value={experience.position || ""}
                      onChange={(e) =>
                        updateExperience(index, "position", e.target.value)
                      }
                      type="text"
                      placeholder="e.g. Software Engineer"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Start Date</label>
                    <input
                      value={experience.start_date || ""}
                      onChange={(e) =>
                        updateExperience(index, "start_date", e.target.value)
                      }
                      type="month"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white text-sm [color-scheme:dark]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">End Date</label>
                    <input
                      value={experience.end_date || ""}
                      onChange={(e) =>
                        updateExperience(index, "end_date", e.target.value)
                      }
                      type="month"
                      disabled={experience.is_current}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white text-sm disabled:opacity-50 disabled:cursor-not-allowed [color-scheme:dark]"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer group/check w-max">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={experience.is_current || false}
                      onChange={(e) => {
                        updateExperience(
                          index,
                          "is_current",
                          e.target.checked ? true : false
                        );
                      }}
                      className="peer sr-only"
                    />
                    <div className="w-5 h-5 rounded border border-gray-500 peer-checked:bg-[#ff2b2b] peer-checked:border-[#ff2b2b] transition-all"></div>
                    <div className="absolute opacity-0 peer-checked:opacity-100 transition-opacity">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-400 group-hover/check:text-white transition-colors">
                    Currently actively engaged in this role
                  </span>
                </label>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Responsibilities & Impact
                    </label>
                    <button
                      onClick={() => generateDescription(index)}
                      disabled={
                        generatingIndex === index ||
                        !experience.position ||
                        !experience.company
                      }
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#ff2b2b]/10 text-[#ff2b2b] rounded-lg hover:bg-[#ff2b2b]/20 transition-colors disabled:opacity-50 border border-[#ff2b2b]/20"
                    >
                      {generatingIndex === index ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3" />
                      )}
                      {generatingIndex === index
                        ? "ENHANCING..."
                        : "AI ENHANCE"}
                    </button>
                  </div>

                  <textarea
                    value={experience.description || ""}
                    onChange={(e) =>
                      updateExperience(index, "description", e.target.value)
                    }
                    rows={4}
                    className="w-full text-sm px-4 py-3 bg-black/40 rounded-xl resize-none border border-white/10 outline-none focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] transition-all text-white placeholder-gray-600 leading-relaxed"
                    placeholder="Document your key responsibilities, quantifiable achievements, and technologies used..."
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
