import { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = "student" | "lecturer" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  regNumber?: string;
  avatar?: string;
  gpa?: number;
  department?: string;
}

interface UserContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock user data
const mockUsers = {
  student: {
    id: "1",
    name: "John Doe",
    email: "john.doe@university.edu",
    role: "student" as UserRole,
    regNumber: "STU2024001",
    gpa: 3.75,
    department: "Computer Science",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  },
  lecturer: {
    id: "2",
    name: "Dr. Sarah Smith",
    email: "sarah.smith@university.edu",
    role: "lecturer" as UserRole,
    department: "Computer Science",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  admin: {
    id: "3",
    name: "Admin User",
    email: "admin@university.edu",
    role: "admin" as UserRole,
    department: "Administration",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
  },
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, role: UserRole) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Mock authentication - accept any password
    const mockUser = mockUsers[role];
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <UserContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
