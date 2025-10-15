import { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface AgentCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onClick: () => void;
}

export const AgentCard = ({ title, description, icon, onClick }: AgentCardProps) => {
  return (
    <Card className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary/50">
      <CardHeader>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onClick} className="w-full group-hover:bg-primary/90">
          Acessar
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
};
