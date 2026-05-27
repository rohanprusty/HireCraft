import {
  FilePenLineIcon,
  LoaderCircleIcon,
  PencilIcon,
  Plus,
  TrashIcon,
  UploadCloud,
  XIcon,
  Crosshair,
  Sparkles,
  FileText
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";
import pdfToText from "react-pdftotext";
import { motion, AnimatePresence } from "framer-motion";

const Dashboard = () => {
  const { user, token } = useSelector((state) => state.auth);

  const colors = ["#ff2b2b", "#d97706", "#dc2626", "#0284c7", "#16a34a"];
  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const loadAllResumes = async () => {
    try {
      const { data } = await api.get("/api/users/resumes", {
        headers: { Authorization: token },
      });

      setAllResumes(data.resumes);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const createResume = async (event) => {
    try {
      event.preventDefault();
      const { data } = await api.post(
        "/api/resumes/create",
        { title },
        { headers: { Authorization: token } }
      );

      setAllResumes([...allResumes, data.resume]);
      setTitle("");
      setShowCreateResume(false);
      navigate(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const uploadResume = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const resumeText = await pdfToText(resume);

      const { data } = await api.post(
        "/api/ai/upload-resume",
        { title, resumeText },
        { headers: { Authorization: token } }
      );

      setTitle("");
      setResume(null);
      setShowUploadResume(false);
      navigate(`/app/builder/${data.resumeId}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }

    setIsLoading(false);
  };

  const editTitle = async (event) => {
    try {
      event.preventDefault();
      const { data } = await api.put(
        "/api/resumes/update",
        { resumeId: editResumeId, resumeData: { title } },
        {
          headers: { Authorization: token },
        }
      );

      setAllResumes(
        allResumes.map((resume) =>
          resume._id === editResumeId ? { ...resume, title } : resume
        )
      );
      setTitle("");
      setEditResumeId("");

      toast.success(data.message, { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message, { style: { background: "#120909", color: "#ff2b2b", border: "1px solid #ff2b2b" } });
    }
  };

  const deleteResume = async (resumeId) => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this resume?"
      );
      if (confirm) {
        const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
          headers: { Authorization: token },
        });

        setAllResumes(allResumes.filter((resume) => resume._id !== resumeId));

        toast.success(data.message, { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message, { style: { background: "#120909", color: "#ff2b2b", border: "1px solid #ff2b2b" } });
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-12">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black mb-2">Workspace</h1>
        <p className="text-gray-400">Initialize a new instance or optimize existing assets.</p>
      </div>

      {/* Main Actions - Large Futuristic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Create New Resume Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowCreateResume(true)}
          className="glass-card h-64 rounded-3xl p-6 cursor-pointer group relative overflow-hidden flex flex-col justify-between border border-[#ff2b2b]/20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff2b2b]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#ff2b2b]/20 blur-[50px] rounded-full group-hover:bg-[#ff2b2b]/30 transition-colors duration-500" />
          
          <div className="w-16 h-16 rounded-2xl bg-[#ff2b2b]/10 flex items-center justify-center border border-[#ff2b2b]/30 group-hover:border-[#ff2b2b] group-hover:glow-red transition-all duration-300">
            <Plus className="text-[#ff2b2b] group-hover:scale-110 transition-transform" size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2 group-hover:text-gradient-red transition-all">Create New</h3>
            <p className="text-gray-400 text-sm">Generate a highly optimized resume using AI intelligence.</p>
          </div>
        </motion.div>

        {/* Upload Resume Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowUploadResume(true)}
          className="glass-card h-64 rounded-3xl p-6 cursor-pointer group relative overflow-hidden flex flex-col justify-between border border-white/10 hover:border-[#ff2b2b]/20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#3b0a0a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#ff2b2b]/30 group-hover:text-[#ff2b2b] transition-all duration-300 text-gray-400">
            <UploadCloud className="group-hover:scale-110 transition-transform" size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2 text-white transition-all">Upload Existing</h3>
            <p className="text-gray-400 text-sm">Parse and rebuild your current resume into the platform.</p>
          </div>
        </motion.div>

        {/* ATS Matcher Card */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/app/ats')}
          className="glass-card h-64 rounded-3xl p-6 cursor-pointer group relative overflow-hidden flex flex-col justify-between border border-white/10 hover:border-[#ff2b2b]/20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#3b0a0a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#ff2b2b]/30 group-hover:text-[#ff2b2b] transition-all duration-300 text-gray-400">
            <Crosshair className="group-hover:scale-110 transition-transform" size={32} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2 text-white transition-all">ATS Job Matcher</h3>
            <p className="text-gray-400 text-sm">Scan your resume against a specific job description.</p>
          </div>
        </motion.div>
      </div>

      {/* Recent Resumes List */}
      {allResumes.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <FileText size={20} className="text-[#ff2b2b]" /> Recent Documents
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {allResumes.map((resume, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={resume._id}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="glass-card h-40 rounded-2xl p-4 cursor-pointer group relative flex flex-col items-center justify-center hover:border-[#ff2b2b]/30 transition-all duration-300"
              >
                <FilePenLineIcon className="text-gray-400 group-hover:text-[#ff2b2b] mb-3 transition-colors" size={28} />
                <p className="text-sm text-center font-medium line-clamp-1">{resume.title}</p>
                <p className="text-[10px] text-gray-500 mt-1">
                  {new Date(resume.updatedAt).toLocaleDateString()}
                </p>

                {/* Actions */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <button
                    onClick={() => { setEditResumeId(resume._id); setTitle(resume.title); }}
                    className="p-1.5 bg-black/50 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                  >
                    <PencilIcon size={14} />
                  </button>
                  <button
                    onClick={() => deleteResume(resume._id)}
                    className="p-1.5 bg-black/50 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-[#ff2b2b] transition-colors"
                  >
                    <TrashIcon size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* MODALS */}
      <AnimatePresence>
        {showCreateResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setShowCreateResume(false)}
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={createResume}
              onClick={(e) => e.stopPropagation()}
              className="glass-card border border-[#ff2b2b]/30 rounded-3xl w-full max-w-md p-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#ff2b2b]/10 to-transparent pointer-events-none" />
              
              <button
                type="button"
                onClick={() => setShowCreateResume(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10"
              >
                <XIcon size={20} />
              </button>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#ff2b2b]/20 flex items-center justify-center mb-6 text-[#ff2b2b]">
                  <Sparkles size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-2">Initialize Instance</h2>
                <p className="text-gray-400 text-sm mb-6">Enter a designation for your new AI resume profile.</p>
                
                <input
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                  type="text"
                  placeholder="e.g. Frontend Engineer - Google"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:border-[#ff2b2b] focus:ring-1 focus:ring-[#ff2b2b] transition-all outline-none mb-6"
                  required
                />

                <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ff2b2b] to-[#3b0a0a] text-white font-bold tracking-wide hover:opacity-90 glow-red-hover transition-all">
                  INITIALIZE RESUME
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}

        {showUploadResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setShowUploadResume(false)}
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={uploadResume}
              onClick={(e) => e.stopPropagation()}
              className="glass-card border border-white/20 rounded-3xl w-full max-w-md p-8 relative overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setShowUploadResume(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10"
              >
                <XIcon size={20} />
              </button>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 text-white">
                  <UploadCloud size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-2">Upload Source File</h2>
                <p className="text-gray-400 text-sm mb-6">Our AI will parse your PDF and construct a new database entry.</p>
                
                <input
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                  type="text"
                  placeholder="Designation (e.g. Product Manager)"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:border-[#ff2b2b] focus:ring-1 focus:ring-[#ff2b2b] transition-all outline-none mb-4"
                  required
                />

                <label
                  htmlFor="resume-input"
                  className="block w-full border-2 border-dashed border-white/20 rounded-xl p-8 mb-6 text-center cursor-pointer hover:border-[#ff2b2b]/50 hover:bg-[#ff2b2b]/5 transition-all group"
                >
                  {resume ? (
                    <div className="flex flex-col items-center">
                      <FileText className="text-[#ff2b2b] mb-2" size={32} />
                      <p className="text-white font-medium">{resume.name}</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center text-gray-400 group-hover:text-white">
                      <UploadCloud size={32} className="mb-2" />
                      <p>Click to browse PDF</p>
                    </div>
                  )}
                </label>
                <input
                  type="file"
                  id="resume-input"
                  accept=".pdf"
                  hidden
                  onChange={(e) => setResume(e.target.files[0])}
                  required
                />

                <button
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold tracking-wide transition-all flex items-center justify-center gap-2 border border-white/10"
                >
                  {isLoading && <LoaderCircleIcon className="animate-spin" size={18} />}
                  {isLoading ? "PARSING DOCUMENT..." : "UPLOAD & PARSE"}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}

        {editResumeId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={() => setEditResumeId("")}
          >
            <motion.form
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onSubmit={editTitle}
              onClick={(e) => e.stopPropagation()}
              className="glass-card border border-white/20 rounded-3xl w-full max-w-md p-8 relative overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setEditResumeId("")}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10"
              >
                <XIcon size={20} />
              </button>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 text-white">
                  <PencilIcon size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-6">Re-designate Profile</h2>
                
                <input
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                  type="text"
                  placeholder="New Title"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 focus:border-[#ff2b2b] focus:ring-1 focus:ring-[#ff2b2b] transition-all outline-none mb-6"
                  required
                />

                <button className="w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold tracking-wide transition-all border border-white/10">
                  UPDATE DESIGNATION
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
