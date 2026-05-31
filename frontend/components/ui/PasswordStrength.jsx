"use client";

export default function PasswordStrength({ password = "" }) {
  const calculateStrength = (pass) => {
    let strength = 0;
    if (!pass) return 0;

    // Length check
    if (pass.length >= 8) strength++;
    if (pass.length >= 12) strength++;

    // Uppercase check
    if (/[A-Z]/.test(pass)) strength++;

    // Lowercase check
    if (/[a-z]/.test(pass)) strength++;

    // Numbers check
    if (/[0-9]/.test(pass)) strength++;

    // Special chars check
    if (/[^A-Za-z0-9]/.test(pass)) strength++;

    return Math.min(strength, 4); // Max 4 levels
  };

  const strength = calculateStrength(password);

  const strengthLevels = [
    { level: 1, label: "Weak", color: "bg-red-500" },
    { level: 2, label: "Fair", color: "bg-amber-500" },
    { level: 3, label: "Good", color: "bg-blue-500" },
    { level: 4, label: "Strong", color: "bg-green-500" },
  ];

  const current = strengthLevels[strength - 1];

  if (!password) {
    return null;
  }

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i <= strength ? current?.color : "bg-gray-300"
            }`}
          />
        ))}
      </div>
      {current && (
        <p className="text-xs font-medium">
          Strength: <span className={`text-${current.color.split("-")[1]}-600`}>{current.label}</span>
        </p>
      )}
      <div className="text-xs text-gray-600 space-y-0.5">
        <p>✓ Use at least 8 characters</p>
        <p>{/[A-Z]/.test(password) ? "✓" : "○"} Include uppercase letter</p>
        <p>{/[0-9]/.test(password) ? "✓" : "○"} Include number</p>
        <p>{/[^A-Za-z0-9]/.test(password) ? "✓" : "○"} Include special character</p>
      </div>
    </div>
  );
}
