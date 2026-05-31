export default function Card({
  children,
  className = "",
  header,
  footer,
  bordered = false,
  interactive = false,
}) {
  const baseStyles =
    "bg-white rounded-xl transition-all duration-200";

  const shadowStyles = interactive
    ? "shadow hover:shadow-lg"
    : "shadow";

  const borderStyles = bordered ? "border border-gray-200" : "";

  return (
    <div className={`${baseStyles} ${shadowStyles} ${borderStyles} ${className}`}>
      {header && (
        <div className="px-6 py-4 border-b border-gray-200">
          {header}
        </div>
      )}

      <div className="p-6">{children}</div>

      {footer && (
        <div className="px-6 py-4 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
}
