import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Bot, Sparkles, LogOut, Brain } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/contexts/SidebarContext";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/" },
  { icon: Bot, label: "Agentes", path: "/agentes" },
  { icon: Brain, label: "Ferramentas", path: "/ferramentas" },
];

export const Sidebar = () => {
  const location = useLocation();
  const { collapsed } = useSidebar();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Redireciona para tela de login
    navigate("/login");
  };

  return (
    <aside className={`fixed left-0 top-0 h-screen border-r border-border bg-card flex flex-col transition-all duration-300 ${collapsed ? 'w-0 overflow-hidden' : 'w-64'}`}>
      <div className="w-full flex items-center justify-center px-4 pt-3 pb-4">
        <img src="https://xkidyyedblnbfatwggoc.supabase.co/storage/v1/object/public/pkt-saas-images/logopkt.png" alt="Logo Pekatê" className="w-full h-auto max-w-[140px] mx-auto" />
      </div>

      <nav className="flex flex-col gap-1 p-4 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:bg-primary hover:text-primary-foreground",
                isActive && "bg-primary text-primary-foreground hover:bg-primary/90",
                collapsed && "justify-center"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <Button
          variant="outline"
          className={`w-full gap-3 hover:bg-primary hover:text-primary-foreground hover:border-primary ${collapsed ? 'justify-center' : 'justify-start'}`}
          onClick={handleLogout}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-5 w-5" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </aside>
  );
};
