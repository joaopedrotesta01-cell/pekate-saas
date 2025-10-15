import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { SidebarProvider, useSidebar } from "@/contexts/SidebarContext";

interface LayoutProps {
  children: ReactNode;
  hideHeader?: boolean;
}

const LayoutContent = ({ children, hideHeader = false }: LayoutProps) => {
  const { collapsed } = useSidebar();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <Sidebar />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? 'ml-0' : 'ml-64'}`}>
        {!hideHeader && <Header />}
        <main className={`flex-1 ${hideHeader ? 'p-0' : 'p-8'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export const Layout = ({ children, hideHeader = false }: LayoutProps) => {
  return (
    <SidebarProvider>
      <LayoutContent hideHeader={hideHeader}>{children}</LayoutContent>
    </SidebarProvider>
  );
};
