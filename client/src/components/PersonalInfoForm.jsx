import {
  BriefcaseBusiness,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";

const PersonalInfoForm = ({
  data,
  onChange,
  removeBackground,
  setRemoveBackground,
}) => {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const fields = [
    {
      key: "full_name",
      label: "Full Name",
      icon: User,
      type: "text",
      required: true,
    },
    {
      key: "email",
      label: "Email Address",
      icon: Mail,
      type: "email",
      required: true,
    },
    { key: "phone", label: "Phone Number", icon: Phone, type: "tel" },
    { key: "location", label: "Location", icon: MapPin, type: "text" },
    {
      key: "profession",
      label: "Profession",
      icon: BriefcaseBusiness,
      type: "text",
    },
    { key: "linkedin", label: "LinkedIn Profile", icon: Linkedin, type: "url" },
    { key: "website", label: "Personal Website", icon: Globe, type: "url" },
  ];

  return (
    <div>
      <h3 className="text-lg font-bold text-white">
        Personal Information
      </h3>
      <p className="text-sm text-gray-400 mb-4">
        Enter your primary contact details
      </p>
      <div className="flex items-center gap-4 bg-black/30 p-4 rounded-xl border border-white/5 mb-6">
        <label className="cursor-pointer group">
          {data.image ? (
            <div className="relative">
              <img
                src={
                  typeof data.image === "string"
                    ? data.image
                    : URL.createObjectURL(data.image)
                }
                alt="user-image"
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#ff2b2b] group-hover:opacity-80 transition-opacity shadow-lg"
              />
              <div className="absolute inset-0 rounded-2xl glow-red pointer-events-none" />
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 text-gray-400 group-hover:text-white transition-colors">
              <div className="w-16 h-16 rounded-2xl border border-dashed border-white/20 flex items-center justify-center bg-black/50 group-hover:border-[#ff2b2b]/50 group-hover:glow-red transition-all">
                <User size={24} className="text-gray-500 group-hover:text-[#ff2b2b]" />
              </div>
              <span className="text-xs font-medium">Upload Photo</span>
            </div>
          )}
          <input
            type="file"
            accept="image/jpeg, image/png"
            className="hidden"
            onChange={(e) => handleChange("image", e.target.files[0])}
          />
        </label>
        {typeof data.image === "object" && (
          <div className="flex flex-col gap-2 pl-4 text-sm border-l border-white/10">
            <p className="text-gray-300 font-medium">Remove Background</p>
            <label className="relative inline-flex items-center cursor-pointer gap-3">
              <input
                type="checkbox"
                className="sr-only peer"
                onChange={() => setRemoveBackground((prev) => !prev)}
                checked={removeBackground}
              />
              <div className="w-9 h-5 bg-black/50 border border-white/20 rounded-full peer peer-checked:bg-[#ff2b2b] peer-checked:border-[#ff2b2b] transition-colors duration-300"></div>
              <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-4 shadow-sm"></span>
            </label>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => {
          const Icon = field.icon;
          return (
            <div key={field.key} className="space-y-1.5">
              <label className="flex items-center gap-2 text-xs font-bold tracking-wider text-gray-400 uppercase">
                <Icon size={14} className="text-[#ff2b2b]" />
                {field.label}
                {field.required && <span className="text-[#ff2b2b]">*</span>}
              </label>
              <input
                type={field.type}
                value={data[field.key] || ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl focus:ring-1 focus:ring-[#ff2b2b] focus:border-[#ff2b2b] outline-none transition-all text-white placeholder-gray-600"
                placeholder={`e.g. ${field.label}`}
                required={field.required}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PersonalInfoForm;
