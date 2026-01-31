import { useState } from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Card } from "@/app/components/Card";
import { Button } from "@/app/components/Button";
import { Input } from "@/app/components/Input";
import { Plus, User, Calendar } from "lucide-react";

interface Task {
  id: number;
  title: string;
  assignee: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
}

interface TaskCardProps {
  task: Task;
  onMove: (taskId: number, newStatus: Task["status"]) => void;
}

function TaskCard({ task, onMove }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const priorityColors = {
    low: "#6c757d",
    medium: "#495057",
    high: "#212529",
  };

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-lg border border-[#e9ecef] mb-3 cursor-move hover:shadow-md transition-shadow ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <h4 className="text-[#212529] flex-1">{task.title}</h4>
        <span
          className="px-2 py-1 rounded text-xs text-white"
          style={{ backgroundColor: priorityColors[task.priority] }}
        >
          {task.priority}
        </span>
      </div>
      <div className="flex items-center gap-2 text-sm text-[#6c757d]">
        <User size={14} />
        <span>{task.assignee}</span>
      </div>
    </div>
  );
}

interface ColumnProps {
  title: string;
  status: Task["status"];
  tasks: Task[];
  onMove: (taskId: number, newStatus: Task["status"]) => void;
}

function Column({ title, status, tasks, onMove }: ColumnProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item: { id: number; status: Task["status"] }) => {
      if (item.status !== status) {
        onMove(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const columnColors = {
    todo: "#6c757d",
    "in-progress": "#495057",
    done: "#212529",
  };

  return (
    <div className="flex-1 min-w-[300px]">
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: columnColors[status] }}
        />
        <h3 className="text-lg text-[#212529]">{title}</h3>
        <span className="text-sm text-[#6c757d]">({tasks.length})</span>
      </div>
      <div
        ref={drop}
        className={`min-h-[500px] bg-[#f8f9fa] rounded-lg p-4 ${
          isOver ? "ring-2 ring-[#212529]" : ""
        }`}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onMove={onMove} />
        ))}
      </div>
    </div>
  );
}

export function TaskBoardPage() {
  const [showNewTask, setShowNewTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Design homepage mockup",
      assignee: "Sarah Chen",
      status: "done",
      priority: "high",
    },
    {
      id: 2,
      title: "Implement navigation bar",
      assignee: "John Smith",
      status: "in-progress",
      priority: "high",
    },
    {
      id: 3,
      title: "Write user documentation",
      assignee: "Emma Wilson",
      status: "in-progress",
      priority: "medium",
    },
    {
      id: 4,
      title: "Setup deployment pipeline",
      assignee: "Mike Johnson",
      status: "todo",
      priority: "high",
    },
    {
      id: 5,
      title: "Create brand guidelines",
      assignee: "Sarah Chen",
      status: "todo",
      priority: "medium",
    },
    {
      id: 6,
      title: "User testing session",
      assignee: "John Smith",
      status: "todo",
      priority: "low",
    },
  ]);

  const handleMoveTask = (taskId: number, newStatus: Task["status"]) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle,
      assignee: "Unassigned",
      status: "todo",
      priority: "medium",
    };
    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setShowNewTask(false);
  };

  const todoTasks = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "in-progress");
  const doneTasks = tasks.filter(t => t.status === "done");

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-8 h-full">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl text-[#212529]">Task Board</h1>
            <Button
              variant="primary"
              className="flex items-center gap-2"
              onClick={() => setShowNewTask(!showNewTask)}
            >
              <Plus size={18} />
              New Task
            </Button>
          </div>
          <p className="text-[#6c757d]">Drag and drop tasks to update their status.</p>
        </div>

        {showNewTask && (
          <Card className="mb-6">
            <form onSubmit={handleAddTask} className="flex gap-4">
              <Input
                type="text"
                placeholder="Task title..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" variant="primary">Add Task</Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setShowNewTask(false)}
              >
                Cancel
              </Button>
            </form>
          </Card>
        )}

        <div className="flex gap-6 overflow-x-auto pb-4">
          <Column
            title="To Do"
            status="todo"
            tasks={todoTasks}
            onMove={handleMoveTask}
          />
          <Column
            title="In Progress"
            status="in-progress"
            tasks={inProgressTasks}
            onMove={handleMoveTask}
          />
          <Column
            title="Done"
            status="done"
            tasks={doneTasks}
            onMove={handleMoveTask}
          />
        </div>
      </div>
    </DndProvider>
  );
}
