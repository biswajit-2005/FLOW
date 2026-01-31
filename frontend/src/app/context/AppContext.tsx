import React, { createContext, useContext, useState, ReactNode } from 'react';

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
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  createWorkspace: (name: string) => void;
  addProject: (project: Omit<Project, 'id' | 'tasks'>) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTaskStatus: (taskId: string, status: Task['status']) => void;
  inviteMember: (email: string, role: User['role']) => void;
  removeMember: (userId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (email: string, password: string) => {
    // Mock authentication
    const user: User = {
      id: '1',
      name: 'John Doe',
      email,
      role: 'Admin',
    };
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const signup = (name: string, email: string, password: string) => {
    // Mock signup
    const user: User = {
      id: '1',
      name,
      email,
      role: 'Admin',
    };
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setCurrentUser(null);
    setWorkspace(null);
    setIsAuthenticated(false);
  };

  const createWorkspace = (name: string) => {
    const newWorkspace: Workspace = {
      id: Date.now().toString(),
      name,
      projects: [],
      members: currentUser ? [currentUser] : [],
    };
    setWorkspace(newWorkspace);
  };

  const addProject = (project: Omit<Project, 'id' | 'tasks'>) => {
    if (!workspace) return;
    const newProject: Project = {
      ...project,
      id: Date.now().toString(),
      tasks: [],
    };
    setWorkspace({
      ...workspace,
      projects: [...workspace.projects, newProject],
    });
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    if (!workspace) return;
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    
    const updatedProjects = workspace.projects.map(project =>
      project.id === task.projectId
        ? { ...project, tasks: [...project.tasks, newTask] }
        : project
    );
    
    setWorkspace({ ...workspace, projects: updatedProjects });
  };

  const updateTaskStatus = (taskId: string, status: Task['status']) => {
    if (!workspace) return;
    
    const updatedProjects = workspace.projects.map(project => ({
      ...project,
      tasks: project.tasks.map(task =>
        task.id === taskId ? { ...task, status } : task
      ),
    }));
    
    setWorkspace({ ...workspace, projects: updatedProjects });
  };

  const inviteMember = (email: string, role: User['role']) => {
    if (!workspace) return;
    
    const newMember: User = {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email,
      role,
    };
    
    setWorkspace({
      ...workspace,
      members: [...workspace.members, newMember],
    });
  };

  const removeMember = (userId: string) => {
    if (!workspace) return;
    
    setWorkspace({
      ...workspace,
      members: workspace.members.filter(member => member.id !== userId),
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        workspace,
        setWorkspace,
        isAuthenticated,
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
