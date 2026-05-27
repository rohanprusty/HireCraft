import { Plus, Trash2, FolderCode } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ProjectForm = ({ data, onChange }) => {
  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      description: "",
    };

    onChange([...data, newProject]);
  };

  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateProject = (index, field, value) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">
            Projects
          </h3>
          <p className="text-sm text-gray-400">Add your key projects</p>
        </div>

        <button
          onClick={addProject}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-[#ff2b2b]/10 text-[#ff2b2b] rounded-xl hover:bg-[#ff2b2b]/20 border border-[#ff2b2b]/30 transition-all glow-red"
        >
          <Plus size={16} />
          ADD PROJECT
        </button>
      </div>

      {data.length === 0 ? (
        <div className="text-center py-12 bg-black/30 rounded-2xl border border-white/5 border-dashed">
          <FolderCode className="w-12 h-12 mx-auto mb-3 text-gray-600" />
          <p className="text-gray-400 font-medium">No projects added yet.</p>
          <p className="text-sm text-gray-500 mt-1">Showcase your technical skills with projects.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {data.map((project, index) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={index}
                className="p-5 bg-black/40 border border-white/10 rounded-2xl space-y-4 relative group"
              >
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <h4 className="text-[#ff2b2b] font-bold text-sm tracking-wider uppercase">Project #{index + 1}</h4>
                  <button
                    onClick={() => removeProject(index)}
                    className="p-1.5 text-gray-500 hover:text-[#ff2b2b] hover:bg-[#ff2b2b]/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="grid gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Project Name</label>
                    <input
                      value={project.name || ""}
                      onChange={(e) => updateProject(index, "name", e.target.value)}
                      type="text"
                      placeholder="e.g. Cyberpunk UI Kit"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Technologies / Type</label>
                    <input
                      value={project.type || ""}
                      onChange={(e) => updateProject(index, "type", e.target.value)}
                      type="text"
                      placeholder="e.g. React, Node.js, WebGL"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Description</label>
                    <textarea
                      rows={4}
                      value={project.description || ""}
                      onChange={(e) =>
                        updateProject(index, "description", e.target.value)
                      }
                      placeholder="Describe the problem it solves and your technical achievements..."
                      className="w-full text-sm px-4 py-3 bg-black/40 rounded-xl resize-none border border-white/10 outline-none focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] transition-all text-white placeholder-gray-600 leading-relaxed"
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

export default ProjectForm;
