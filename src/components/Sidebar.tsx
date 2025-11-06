import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  User,
  MessageSquare,
  Users,
  Settings,
  GraduationCap,
  X,
} from "lucide-react";
import { useUser } from "@/context/UserContext";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user } = useUser();

  const studentLinks = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/courses", icon: BookOpen, label: "Courses" },
    { to: "/results", icon: FileText, label: "Results" },
    { to: "/profile", icon: User, label: "Profile" },
    { to: "/chat", icon: MessageSquare, label: "AI Assistant" },
  ];

  const lecturerLinks = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/courses", icon: BookOpen, label: "My Courses" },
    { to: "/students", icon: Users, label: "Students" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  const adminLinks = [
    { to: "/admin", icon: LayoutDashboard, label: "Admin Dashboard" },
    { to: "/admin/students", icon: GraduationCap, label: "Students" },
    { to: "/admin/lecturers", icon: Users, label: "Lecturers" },
    { to: "/admin/courses", icon: BookOpen, label: "Courses" },
    { to: "/admin/settings", icon: Settings, label: "Settings" },
  ];

  const links =
    user?.role === "admin"
      ? adminLinks
      : user?.role === "lecturer"
      ? lecturerLinks
      : studentLinks;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r bg-sidebar transition-transform duration-300 md:sticky md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between p-4 md:hidden">
            <span className="text-lg font-semibold text-sidebar-foreground">
              Menu
            </span>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 space-y-1 p-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )
                }
              >
                <link.icon className="h-5 w-5" />
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="border-t p-4">
            <div className="text-xs text-sidebar-foreground/60">
              © 2024 University Portal
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
