import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Star, Plus, Trophy, CheckCircle2 } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface TasksViewProps {
  currentUser: any;
  familyMembers: any[];
  language: Language;
}

// Mock tasks data
const mockTasks = [
  {
    id: '1',
    title: '做作业',
    description: '完成数学和语文作业',
    assignedTo: '3',
    stars: 5,
    completed: false,
    dueDate: '今天',
    category: 'study',
    recurring: 'daily'
  },
  {
    id: '2',
    title: '整理房间',
    description: '整理床铺和书桌',
    assignedTo: '3',
    stars: 3,
    completed: true,
    dueDate: '今天',
    category: 'chores',
    recurring: 'daily'
  },
  {
    id: '3',
    title: '练习钢琴',
    description: '练习30分钟',
    assignedTo: '4',
    stars: 4,
    completed: false,
    dueDate: '今天',
    category: 'hobby',
    recurring: 'daily'
  },
  {
    id: '4',
    title: '帮忙洗碗',
    description: '晚饭后洗碗',
    assignedTo: '4',
    stars: 2,
    completed: false,
    dueDate: '今天',
    category: 'chores',
    recurring: 'daily'
  },
  {
    id: '5',
    title: '阅读30分钟',
    description: '课外阅读',
    assignedTo: '3',
    stars: 3,
    completed: false,
    dueDate: '今天',
    category: 'study',
    recurring: 'daily'
  },
];

const categoryIcons: Record<string, string> = {
  study: '📚',
  chores: '🧹',
  hobby: '🎨',
  health: '💪'
};

const categoryColors: Record<string, string> = {
  study: 'bg-blue-100 text-blue-700',
  chores: 'bg-green-100 text-green-700',
  hobby: 'bg-purple-100 text-purple-700',
  health: 'bg-orange-100 text-orange-700'
};

export function TasksView({ currentUser, familyMembers, language }: TasksViewProps) {
  const [tasks, setTasks] = useState(mockTasks);
  const [filter, setFilter] = useState<'all' | 'todo' | 'completed'>('all');

  const t = translations[language];

  // Filter tasks based on current user and completion status
  const filteredTasks = tasks.filter(task => {
    const belongsToUser = currentUser.role === 'parent' || task.assignedTo === currentUser.id;
    const matchesFilter = 
      filter === 'all' || 
      (filter === 'todo' && !task.completed) || 
      (filter === 'completed' && task.completed);
    return belongsToUser && matchesFilter;
  });

  const handleToggleTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const getAssignedMember = (memberId: string) => {
    return familyMembers.find(m => m.id === memberId);
  };

  // Calculate progress
  const totalTasks = filteredTasks.length;
  const completedTasks = filteredTasks.filter(t => t.completed).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const totalStarsEarned = filteredTasks.filter(t => t.completed).reduce((sum, t) => sum + t.stars, 0);

  return (
    <div className="space-y-4">
      {/* Stats Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{t.taskProgress}</span>
            <Badge variant="outline" className="gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              {t.starsEarnedToday} {totalStarsEarned} {t.stars}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>{t.completionProgress}</span>
              <span className="font-medium">{completedTasks}/{totalTasks}</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {currentUser.role === 'child' && (
            <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
              <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t.totalStars}</p>
                <p className="text-2xl font-bold text-yellow-600">{currentUser.stars}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Filter Buttons */}
      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          {t.allTasks}
        </Button>
        <Button
          variant={filter === 'todo' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('todo')}
        >
          {t.pending}
        </Button>
        <Button
          variant={filter === 'completed' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('completed')}
        >
          {t.completed}
        </Button>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-gray-500">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>{t.noTasks}</p>
            </CardContent>
          </Card>
        ) : (
          filteredTasks.map(task => {
            const assignedMember = getAssignedMember(task.assignedTo);
            const categoryLabel = 
              task.category === 'study' ? t.study :
              task.category === 'chores' ? t.chores :
              task.category === 'hobby' ? t.hobby : t.health;

            return (
              <Card key={task.id} className={task.completed ? 'opacity-60' : ''}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => handleToggleTask(task.id)}
                      className="mt-1"
                      disabled={currentUser.role === 'parent'}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1">
                          <h3 className={`font-medium ${task.completed ? 'line-through' : ''}`}>
                            {task.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                        </div>
                        <div className="flex items-center gap-1 text-yellow-500 shrink-0">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="font-medium">{task.stars}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className={categoryColors[task.category]}>
                          {categoryIcons[task.category]} {categoryLabel}
                        </Badge>
                        
                        {currentUser.role === 'parent' && assignedMember && (
                          <Badge variant="outline" className="gap-1">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: assignedMember.color }} />
                            {assignedMember.name}
                          </Badge>
                        )}

                        <Badge variant="outline" className="text-xs">
                          📅 {t.dueToday}
                        </Badge>

                        {task.recurring && (
                          <Badge variant="secondary" className="text-xs">
                            🔄 {t.daily}
                          </Badge>
                        )}

                        {task.completed && (
                          <Badge className="bg-green-500 text-xs">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            {t.completed}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Add Task Button (Parent Only) */}
      {currentUser.role === 'parent' && (
        <Button className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg">
          <Plus className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}