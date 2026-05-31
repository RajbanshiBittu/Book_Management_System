import { BookOpen } from "lucide-react";
import Button from "./Button";

export default function EmptyState({
  title = "No Items Found",
  description = "There are no items to display at the moment.",
  icon: Icon = BookOpen,
  actionLabel = "Go Back",
  onAction = () => window.history.back(),
  showAction = true,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <Icon className="w-16 h-16 text-gray-300 mb-4" />
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-500 text-center max-w-md mb-6">{description}</p>
      {showAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
