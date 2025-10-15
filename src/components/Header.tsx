import { Button } from "@/components/ui/button";
import { PanelLeftClose, PanelLeftOpen, User2 } from "lucide-react";
import { useSidebar } from "@/contexts/SidebarContext";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";

export const Header = () => {
  const { collapsed, toggleSidebar } = useSidebar();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const navigate = useNavigate();

  // Buscar usuário autenticado no Supabase (no mount)
  useState(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      setUserEmail(data?.user?.email || null);
    })();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <header className="h-16 border-b border-border bg-background flex items-center px-6 justify-between">
      {/* Esquerda - Botão sidebar */}
      <Button variant="ghost" size="sm" onClick={toggleSidebar}>
        {collapsed ? (
          <PanelLeftOpen className="h-4 w-4" />
        ) : (
          <PanelLeftClose className="h-4 w-4" />
        )}
      </Button>
      {/* Direita - Botão User */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="ml-auto">
            <User2 className="h-6 w-6" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[220px]">
          <div className="px-3 py-2">
            <div className="text-sm font-semibold">Pekatê Brasil</div>
            <div className="text-xs text-muted-foreground break-all">{userEmail || 'usuário@pekate.com.br'}</div>
          </div>
          <DropdownMenuItem onClick={handleLogout} className="mt-2 text-red-600 hover:bg-red-50 cursor-pointer">
            Sair
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
};
