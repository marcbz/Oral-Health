export const MEDICAL_DISCLAIMER =
  "This quiz is for educational purposes only. It does not diagnose or treat any condition. If you have pain, swelling, loose teeth, or bleeding that will not stop, contact a dentist or healthcare professional.";

export function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`text-base leading-relaxed text-muted ${className}`}>{MEDICAL_DISCLAIMER}</p>
  );
}
