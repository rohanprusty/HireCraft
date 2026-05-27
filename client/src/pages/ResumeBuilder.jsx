import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  Briefcase,
  ChevronDown,
  ChevronUp,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  FileText,
  FolderIcon,
  GraduationCap,
  Share2Icon,
  Sparkles,
  User,
  Save,
  CheckCircle2,
} from "lucide-react";
import PersonalInfoForm from "../components/PersonalInfoForm";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import ColorPicker from "../components/ColorPicker";
import ProfessionalSummaryForm from "../components/ProfessionalSummaryForm";
import ExperienceForm from "../components/ExperienceForm";
import EducationForm from "../components/EducationForm";
import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const ResumeBuilder = () => {
  const { resumeId } = useParams();

  const { token } = useSelector((state) => state.auth);

  const [resumeData, setResumeData] = useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: "classic",
    accent_color: "#ff2b2b",
    public: false,
  });

  const [openSection, setOpenSection] = useState("personal");
  const [removeBackground, setRemoveBackground] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const loadExistingResume = async () => {
    try {
      const { data } = await api.get(`/api/resumes/get/${resumeId}`, {
        headers: { Authorization: token },
      });

      if (data.resume) {
        setResumeData(data.resume);
        document.title = data.resume.title;
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const sections = [
    { id: "personal", name: "Personal Information", icon: User },
    { id: "summary", name: "Professional Summary", icon: FileText },
    { id: "experience", name: "Work Experience", icon: Briefcase },
    { id: "education", name: "Education History", icon: GraduationCap },
    { id: "projects", name: "Key Projects", icon: FolderIcon },
    { id: "skills", name: "Core Skills", icon: Sparkles },
  ];

  useEffect(() => {
    loadExistingResume();
  }, []);

  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append(
        "resumeData",
        JSON.stringify({ public: !resumeData.public })
      );

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData({ ...resumeData, public: !resumeData.public });
      toast.success(data.message, { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
    } catch (error) {
      console.error("Error saving resume:", error);
    }
  };

  const handleShare = () => {
    const frontendUrl = window.location.href.split("/app/")[0];
    const resumeUrl = frontendUrl + "/view/" + resumeId;

    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My Resume" });
    } else {
      navigator.clipboard.writeText(resumeUrl);
      toast.success("Link copied to clipboard!", { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
    }
  };

  const downloadResume = () => {
    window.print();
  };

  const saveResume = async () => {
    setIsSaving(true);
    try {
      let updatedResumeData = structuredClone(resumeData);

      if (typeof resumeData.personal_info.image === "object") {
        delete updatedResumeData.personal_info.image;
      }

      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("resumeData", JSON.stringify(updatedResumeData));
      removeBackground && formData.append("removeBackground", "yes");
      typeof resumeData.personal_info.image === "object" &&
        formData.append("image", resumeData.personal_info.image);

      const { data } = await api.put("/api/resumes/update", formData, {
        headers: { Authorization: token },
      });

      setResumeData(data.resume);
      toast.success(data.message, { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
    } catch (error) {
      console.error("Error saving resume:", error);
      toast.error("Failed to save", { style: { background: "#120909", color: "#ff2b2b", border: "1px solid #ff2b2b" } });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="h-full flex flex-col text-white">
      {/* Top Navbar Workspace */}
      <div className="flex items-center justify-between mb-6 glass-card p-4 rounded-2xl border border-white/10">
        <div className="flex items-center gap-4">
          <Link
            to={"/app"}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
          >
            <ArrowLeftIcon size={20} />
          </Link>
          <div className="hidden sm:block">
            <h2 className="text-lg font-bold">{resumeData.title || "Untitled Document"}</h2>
            <p className="text-xs text-[#ff2b2b] flex items-center gap-1">
              <CheckCircle2 size={12} /> Auto-saving enabled
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {resumeData.public && (
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border border-blue-500/20 transition-all text-sm font-medium"
            >
              <Share2Icon size={16} /> <span className="hidden sm:block">Share</span>
            </button>
          )}

          <button
            onClick={changeResumeVisibility}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all text-sm font-medium ${
              resumeData.public 
              ? "bg-purple-500/10 text-purple-400 border-purple-500/20 hover:bg-purple-500/20"
              : "bg-gray-500/10 text-gray-400 border-gray-500/20 hover:bg-gray-500/20"
            }`}
          >
            {resumeData.public ? <EyeIcon size={16} /> : <EyeOffIcon size={16} />}
            <span className="hidden sm:block">{resumeData.public ? "Public" : "Private"}</span>
          </button>

          <button
            onClick={downloadResume}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-all text-sm font-medium"
          >
            <DownloadIcon size={16} /> <span className="hidden sm:block">Export</span>
          </button>

          <button
            onClick={saveResume}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gradient-to-r from-[#ff2b2b] to-[#3b0a0a] text-white font-bold hover:opacity-90 transition-all glow-red text-sm"
          >
            <Save size={16} className={isSaving ? "animate-pulse" : ""} /> 
            <span className="hidden sm:block">{isSaving ? "Saving..." : "Save"}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {/* Left Panel - Live Resume Preview (Sticky) */}
        <div className="lg:w-1/2 h-full flex flex-col relative rounded-2xl glass-card border border-[#ff2b2b]/20 p-2 overflow-hidden">
          {/* Subtle animated background behind preview */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#ff2b2b]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex justify-between items-center px-4 py-3 border-b border-white/5 bg-black/20 rounded-t-xl z-10">
            <h3 className="text-sm font-bold tracking-wider text-gray-400 flex items-center gap-2">
              <EyeIcon size={14} className="text-[#ff2b2b]" /> LIVE RENDER
            </h3>
            <div className="flex gap-2">
              <TemplateSelector
                selectedTemplate={resumeData.template}
                onChange={(template) =>
                  setResumeData((prev) => ({ ...prev, template }))
                }
              />
              <ColorPicker
                selectedColor={resumeData.accent_color}
                onChange={(color) =>
                  setResumeData((prev) => ({
                    ...prev,
                    accent_color: color,
                  }))
                }
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar z-10">
            <div className="origin-top max-w-[800px] mx-auto shadow-2xl">
              <ResumePreview
                data={resumeData}
                template={resumeData.template}
                accentcolor={resumeData.accent_color}
              />
            </div>
          </div>
        </div>

        {/* Right Panel - Accordion Forms */}
        <div className="lg:w-1/2 h-full overflow-y-auto custom-scrollbar pr-2 space-y-4">
          {sections.map((section) => (
            <div key={section.id} className="glass-card rounded-2xl border border-white/10 overflow-hidden">
              <button
                onClick={() => setOpenSection(openSection === section.id ? null : section.id)}
                className={`w-full flex items-center justify-between p-5 transition-colors ${
                  openSection === section.id ? "bg-[#ff2b2b]/10 border-b border-[#ff2b2b]/20" : "hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${openSection === section.id ? "bg-[#ff2b2b] text-white shadow-[0_0_15px_rgba(255,43,43,0.5)]" : "bg-white/5 text-gray-400"}`}>
                    <section.icon size={20} />
                  </div>
                  <span className={`font-bold text-lg ${openSection === section.id ? "text-white" : "text-gray-400"}`}>
                    {section.name}
                  </span>
                </div>
                {openSection === section.id ? (
                  <ChevronUp className="text-[#ff2b2b]" />
                ) : (
                  <ChevronDown className="text-gray-500" />
                )}
              </button>

              <AnimatePresence>
                {openSection === section.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6">
                      {section.id === "personal" && (
                        <PersonalInfoForm
                          data={resumeData.personal_info}
                          onChange={(data) =>
                            setResumeData((prev) => ({
                              ...prev,
                              personal_info: data,
                            }))
                          }
                          removeBackground={removeBackground}
                          setRemoveBackground={setRemoveBackground}
                        />
                      )}

                      {section.id === "summary" && (
                        <ProfessionalSummaryForm
                          data={resumeData.professional_summary}
                          onChange={(data) =>
                            setResumeData((prev) => ({
                              ...prev,
                              professional_summary: data,
                            }))
                          }
                          setResumeData={setResumeData}
                        />
                      )}

                      {section.id === "experience" && (
                        <ExperienceForm
                          data={resumeData.experience}
                          onChange={(data) =>
                            setResumeData((prev) => ({
                              ...prev,
                              experience: data,
                            }))
                          }
                        />
                      )}

                      {section.id === "education" && (
                        <EducationForm
                          data={resumeData.education}
                          onChange={(data) =>
                            setResumeData((prev) => ({
                              ...prev,
                              education: data,
                            }))
                          }
                        />
                      )}

                      {section.id === "projects" && (
                        <ProjectForm
                          data={resumeData.project}
                          onChange={(data) =>
                            setResumeData((prev) => ({
                              ...prev,
                              project: data,
                            }))
                          }
                        />
                      )}

                      {section.id === "skills" && (
                        <SkillsForm
                          data={resumeData.skills}
                          onChange={(data) =>
                            setResumeData((prev) => ({
                              ...prev,
                              skills: data,
                            }))
                          }
                        />
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
