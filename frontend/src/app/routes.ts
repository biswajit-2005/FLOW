import { createBrowserRouter } from 'react-router';
import { Landing } from '@/app/pages/Landing';
import { Login } from '@/app/pages/Login';
import { Signup } from '@/app/pages/Signup';
import { CreateWorkspace } from '@/app/pages/CreateWorkspace';
import { Dashboard } from '@/app/pages/Dashboard';
import { Projects } from '@/app/pages/Projects';
import { TaskBoard } from '@/app/pages/TaskBoard';
import { InviteMembers } from '@/app/pages/InviteMembers';
import { Settings } from '@/app/pages/Settings';
import { Activity } from '@/app/pages/Activity';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Landing,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/signup',
    Component: Signup,
  },
  {
    path: '/create-workspace',
    Component: CreateWorkspace,
  },
  {
    path: '/dashboard',
    Component: Dashboard,
  },
  {
    path: '/projects',
    Component: Projects,
  },
  {
    path: '/task-board',
    Component: TaskBoard,
  },
  {
    path: '/workspace/projects/:projectId/tasks',
    Component: TaskBoard,
  },
  {
    path: '/invite-members',
    Component: InviteMembers,
  },
  {
    path: '/settings',
    Component: Settings,
  },
  {
    path: '/activity',
    Component: Activity,
  },
]);
