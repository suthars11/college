import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { toast } from "react-hot-toast";

const ZebraBadge = ({ value }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        toast.success("Branch Creation Id Copied Successfully!")
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative inline-flex items-center gap-3 bg-amber-50 px-5 py-3 rounded-xl font-semibold text-amber-600">

            {/* Animated zebra border */}
            <div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                    padding: "2px",
                    backgroundImage:
                        "repeating-linear-gradient(90deg, #f59e0b 0px, #f59e0b 14px, #fde68a 14px, #fde68a 28px)",
                    backgroundSize: "28px 100%",
                    animation: "march 0.6s linear infinite",
                    WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                }}
            />
            <span className="text-sm tracking-wider">{value}</span>

            {/* Copy button */}
            <button
                onClick={handleCopy}
                title="Copy to clipboard"
                className="ml-1 p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-600 hover:text-amber-800 transition-all duration-200 active:scale-95"
            >
                {copied ? (
                    <Check size={14} strokeWidth={2.5} className="text-green-600" />
                ) : (
                    <Copy size={14} strokeWidth={2.5} />
                )}
            </button>
        </div>
    );
};

export default ZebraBadge;