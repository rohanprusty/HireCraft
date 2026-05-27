import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";

const ProfessionalSummaryForm = ({ data, onChange, setResumeData }) => {
  const { token } = useSelector((state) => state.auth);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateSummary = async () => {
    try {
      setIsGenerating(true);
      const prompt = `enhance my professional summary "${data}"`;

      const response = await api.post(
        "/api/ai/enhanced-pro-sum",
        { userContent: prompt },
        { headers: { Authorization: token } }
      );

      setResumeData((prev) => ({
        ...prev,
        professional_summary: response.data.enhancedContent,
      }));
      toast.success("Summary enhanced successfully!", { style: { background: "#120909", color: "#fff", border: "1px solid #ff2b2b" } });
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message, { style: { background: "#120909", color: "#ff2b2b", border: "1px solid #ff2b2b" } });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">
            Professional Summary
          </h3>
          <p className="text-sm text-gray-400">
            Write a compelling overview of your career
          </p>
        </div>

        <button
          disabled={isGenerating}
          onClick={generateSummary}
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold bg-[#ff2b2b]/10 text-[#ff2b2b] rounded-xl hover:bg-[#ff2b2b]/20 border border-[#ff2b2b]/30 transition-all disabled:opacity-50 glow-red"
        >
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isGenerating ? "ENHANCING..." : "AI ENHANCE"}
        </button>
      </div>

      <div className="mt-4">
        <textarea
          value={data || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={7}
          className="w-full p-4 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600 resize-none text-sm leading-relaxed"
          placeholder="e.g. Results-driven Frontend Engineer with 5+ years of experience building scalable web applications..."
        />
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Tip: Keep it concise (3-4 sentences) and focus on achievements.
          </p>
          <span className="text-xs font-medium text-[#ff2b2b]">
            {data ? data.split(" ").filter(w => w.length > 0).length : 0} words
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSummaryForm;
