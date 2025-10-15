import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, XCircle } from "lucide-react";

interface StatusBadgeProps {
  status: "completed" | "running" | "failed";
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const config = {
    completed: {
      label: "Concluído",
      icon: CheckCircle,
      className: "bg-success/10 text-success hover:bg-success/20",
    },
    running: {
      label: "Em andamento",
      icon: Clock,
      className: "bg-info/10 text-info hover:bg-info/20",
    },
    failed: {
      label: "Falhou",
      icon: XCircle,
      className: "bg-destructive/10 text-destructive hover:bg-destructive/20",
    },
  };

  const { label, icon: Icon, className } = config[status];

  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
};
