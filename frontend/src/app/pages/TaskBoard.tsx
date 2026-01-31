import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Sidebar } from '@/app/components/Sidebar';
import { Navbar } from '@/app/components/Navbar';
import { Card } from '@/app/components/Card';
import { Button } from '@/app/components/Button';
import { Input } from '@/app/components/Input';
import { Modal } from '@/app/components/Modal';
import { useApp } from '@/app/context/AppContext';
import { Plus, User } from 'lucide-react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const TaskCard: React.FC<{
  task: any;
  onStatusChange: (taskId: string, newStatus: string) => void;
}> = ({ task, onStatusChange }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'task',
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-lg border border-[#dee2e6] shadow-sm hover:shadow-md transition-all cursor-move ${isDragging ? 'opacity-50' : ''
        }`}
    >
      <h4 className="text-[#212529] mb-2">{task.title}</h4>
      {task.assignedTo && (
        <div className="flex items-center gap-2 text-sm text-[#6c757d]">
          <User size={14} />
          <span>{task.assignedTo}</span>
        </div>
      )}
    </div>
  );
};

const Column: React.FC<{
  status: string;
  tasks: any[];
  onDrop: (taskId: string, newStatus: string) => void;
}> = ({ status, tasks, onDrop }) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'task',
    drop: (item: { id: string }) => onDrop(item.id, status),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const statusColors: any = {
    'To Do': 'border-yellow-500',
    'In Progress': 'border-blue-500',
    'Done': 'border-green-500',
  };

  return (
    <div
      ref={drop}
      className={`flex-1 bg-[#f8f9fa] rounded-xl p-4 min-h-[500px] border-t-4 ${statusColors[status]
        } ${isOver ? 'bg-[#e9ecef]' : ''}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[#212529]">{status}</h3>
        <span className="text-sm px-2 py-1 bg-white rounded-full text-[#6c757d]">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onStatusChange={onDrop} />
        ))}
      </div>
    </div>
  );
};

export const TaskBoard: React.FC = () => {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const { workspace, addTask, updateTaskStatus, isLoading } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState('');

  if (isLoading) {
    return <div className="p-8">Loading...</div>;
  }

  if (!workspace || workspace.projects.length === 0) {
    navigate('/projects');
    return null;
  }

  const currentProject = projectId
    ? workspace.projects.find(p => p.id === projectId) || workspace.projects[0]
    : workspace.projects[0];

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskTitle.trim()) {
      addTask({
        title: taskTitle,
        status: 'To Do',
        assignedTo: assignedTo || undefined,
        projectId: currentProject.id,
      });
      setTaskTitle('');
      setAssignedTo('');
      setIsModalOpen(false);
    }
  };

  const handleTaskDrop = (taskId: string, newStatus: string) => {
    updateTaskStatus(taskId, newStatus as any);
  };

  const todoTasks = currentProject.tasks.filter(t => t.status === 'To Do');
  const inProgressTasks = currentProject.tasks.filter(t => t.status === 'In Progress');
  const doneTasks = currentProject.tasks.filter(t => t.status === 'Done');

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen bg-[#f8f9fa]">
        <Sidebar workspaceName={workspace.name} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />

          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-3xl text-[#212529] mb-2">{currentProject.name}</h1>
                  <p className="text-[#6c757d]">{currentProject.description}</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>
                  <Plus size={20} className="mr-2" />
                  Add Task
                </Button>
              </div>

              <div className="flex gap-6">
                <Column status="To Do" tasks={todoTasks} onDrop={handleTaskDrop} />
                <Column status="In Progress" tasks={inProgressTasks} onDrop={handleTaskDrop} />
                <Column status="Done" tasks={doneTasks} onDrop={handleTaskDrop} />
              </div>
            </div>
          </main>
        </div>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Create New Task"
        >
          <form onSubmit={handleCreateTask} className="space-y-6">
            <Input
              label="Task Title"
              type="text"
              placeholder="e.g., Design homepage mockup"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              required
            />

            <Input
              label="Assign To (Optional)"
              type="text"
              placeholder="Team member name"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
            />

            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                Create Task
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </DndProvider>
  );
};
