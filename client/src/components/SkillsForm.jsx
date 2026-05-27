import { Plus, Sparkles, X, Code2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SkillsForm = ({ data, onChange }) => {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (indexToRemove) => {
    onChange(data.filter((_, index) => index !== indexToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-bold text-white">
          Skills
        </h3>
        <p className="text-sm text-gray-400">
          Add your technical and soft skills
        </p>
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="e.g. React.js, Tailwind CSS, Python"
          className="flex-1 px-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
          onChange={(e) => setNewSkill(e.target.value)}
          value={newSkill}
          onKeyDown={handleKeyPress}
        />

        <button
          onClick={addSkill}
          disabled={!newSkill.trim()}
          className="flex items-center justify-center gap-2 px-6 py-3 font-bold bg-[#ff2b2b]/10 text-[#ff2b2b] rounded-xl hover:bg-[#ff2b2b]/20 border border-[#ff2b2b]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed glow-red"
        >
          <Plus size={18} />
        </button>
      </div>

      {data.length > 0 ? (
        <div className="flex flex-wrap gap-2 min-h-[100px] p-4 bg-black/20 rounded-xl border border-white/5">
          <AnimatePresence>
            {data.map((skill, index) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                key={skill}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#ff2b2b]/10 border border-[#ff2b2b]/30 text-[#ff2b2b] rounded-lg text-sm font-medium hover:bg-[#ff2b2b]/20 transition-colors"
              >
                {skill}
                <button
                  onClick={() => removeSkill(index)}
                  className="hover:bg-[#ff2b2b]/20 rounded-md p-0.5 transition-colors"
                >
                  <X size={14} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-10 bg-black/30 rounded-2xl border border-white/5 border-dashed">
          <Code2 className="w-12 h-12 mx-auto mb-3 text-gray-600" />
          <p className="text-gray-400 font-medium">No skills added yet.</p>
          <p className="text-sm text-gray-500 mt-1">Add your technical and soft skills above.</p>
        </div>
      )}

      <div className="bg-[#ff2b2b]/5 border border-[#ff2b2b]/20 p-4 rounded-xl flex gap-3 items-start">
        <Sparkles className="text-[#ff2b2b] w-5 h-5 shrink-0 mt-0.5" />
        <p className="text-sm text-gray-300">
          <strong className="text-[#ff2b2b]">Tip:</strong> Add 8-12 relevant skills. Mix hard technical skills (e.g. Next.js, WebGL) with important soft skills (e.g. Agile Leadership).
        </p>
      </div>
    </div>
  );
};

export default SkillsForm;
