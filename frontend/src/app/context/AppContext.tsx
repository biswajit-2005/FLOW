import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Member';
}

export interface Task {
  id: string;
  title: string;
  status: 'To Do' | 'In Progress' | 'Done';
  assignedTo?: string;
  projectId: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tasks: Task[];
}

export interface Workspace {
  id: string;
  name: string;
  projects: Project[];
  members: User[];
}

interface AppContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  workspace: Workspace | null;
  setWorkspace: (workspace: Workspace | null) => void;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  createWorkspace: (name: string) => Promise<void>;
  addProject: (project: Omit<Project, 'id' | 'tasks'>) => Promise<void>;
  addTask: (task: Omit<Task, 'id'>) => Promise<void>;
  updateTaskStatus: (taskId: string, status: Task['status']) => Promise<void>;
  inviteMember: (email: string, role: User['role']) => Promise<void>;
  removeMember: (userId: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

const API_URL = 'http://localhost:5000';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState<boolean>(!!localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      // Validate token or just load initial data
      // For simplicity, we'll try to fetch the workspace using the token
      fetchWorkspace(token);
    } else {
      setIsLoading(false);
    }
  }, [token]);

  const fetchWorkspace = async (authToken: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/workspaces`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        setWorkspace(data);
        setIsAuthenticated(true);
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          setCurrentUser(JSON.parse(storedUser));
        }
      } else {
        // If token is invalid
        logout();
      }
    } catch (error) {
      console.error("Failed to fetch workspace", error);
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error('Login failed');

    const data = await res.json();
    setToken(data.token);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user)); // Simple persistence
    setCurrentUser(data.user);
    setIsAuthenticated(true);
    // Fetch workspace immediately
    await fetchWorkspace(data.token);
  };

  const signup = async (name: string, email: string, password: string) => {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });

    if (!res.ok) throw new Error('Signup failed');

    const data = await res.json();
    setToken(data.token);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setCurrentUser(data.user);
    setIsAuthenticated(true);
    await fetchWorkspace(data.token);
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setWorkspace(null);
    setIsAuthenticated(false);
  };

  const createWorkspace = async (name: string) => {
    if (!token) return;
    const res = await fetch(`${API_URL}/workspaces`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      await fetchWorkspace(token);
    }
  };

  const addProject = async (project: Omit<Project, 'id' | 'tasks'>) => {
    if (!token) return;
    const res = await fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(project),
    });
    if (res.ok) {
      await fetchWorkspace(token);
    }
  };

  const addTask = async (task: Omit<Task, 'id'>) => {
    if (!token) return;
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(task),
    });
    if (res.ok) {
      await fetchWorkspace(token);
    }
  };

  const updateTaskStatus = async (taskId: string, status: Task['status']) => {
    if (!token) return;
    const res = await fetch(`${API_URL}/tasks/${taskId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await fetchWorkspace(token);
    }
  };

  const inviteMember = async (email: string, role: User['role']) => {
    if (!token) return;
    await fetch(`${API_URL}/workspaces/invite`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ email, role }),
    });
    // Can refetch to show new member
    await fetchWorkspace(token);
  };

  const removeMember = async (userId: string) => {
    // Backend Implementation Missing for Remove Member
    // Leaving as mockup or TODO
    console.warn("Remove member not implemented in backend yet");
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        workspace,
        setWorkspace,
        isAuthenticated,
        isLoading,
        login,
        signup,
        logout,
        createWorkspace,
        addProject,
        addTask,
        updateTaskStatus,
        inviteMember,
        removeMember,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
