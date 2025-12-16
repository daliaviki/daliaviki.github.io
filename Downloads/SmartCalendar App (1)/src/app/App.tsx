import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Users, Languages } from 'lucide-react';
import { CalendarView } from './components/CalendarView';
import { TasksView } from './components/TasksView';
import { RewardsView } from './components/RewardsView';
import { translations, Language } from './utils/translations';

// Mock family members
const familyMembers = [
  { id: '1', name: '妈妈', role: 'parent', color: '#FF6B9D' },
  { id: '2', name: '爸爸', role: 'parent', color: '#4A90E2' },
  { id: '3', name: '小明', role: 'child', color: '#FFA500', stars: 45 },
  { id: '4', name: '小红', role: 'child', color: '#9B59B6', stars: 38 }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(familyMembers[0]);
  const [activeTab, setActiveTab] = useState('calendar');
  const [language, setLanguage] = useState<Language>('zh');

  const t = translations[language];

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">{t.appTitle}</h1>
              <p className="text-xs text-gray-500">{t.appSubtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <Button 
              variant="outline" 
              size="sm"
              onClick={toggleLanguage}
              className="gap-2"
            >
              <Languages className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'zh' ? 'EN' : '中文'}</span>
            </Button>

            <div className="text-right hidden sm:block">
              <p className="text-xs text-gray-500">{t.currentUser}</p>
              <p className="font-medium text-gray-900">{currentUser.name}</p>
            </div>
            <Select value={currentUser.id} onValueChange={(id) => setCurrentUser(familyMembers.find(m => m.id === id)!)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {familyMembers.map(member => (
                  <SelectItem key={member.id} value={member.id}>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: member.color }} />
                      {member.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 h-auto p-1">
            <TabsTrigger value="calendar" className="text-sm py-2.5">
              📅 {t.calendar}
            </TabsTrigger>
            <TabsTrigger value="tasks" className="text-sm py-2.5">
              ✅ {t.tasks}
            </TabsTrigger>
            <TabsTrigger value="rewards" className="text-sm py-2.5">
              ⭐ {t.rewards}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="mt-0">
            <CalendarView currentUser={currentUser} familyMembers={familyMembers} language={language} />
          </TabsContent>

          <TabsContent value="tasks" className="mt-0">
            <TasksView currentUser={currentUser} familyMembers={familyMembers} language={language} />
          </TabsContent>

          <TabsContent value="rewards" className="mt-0">
            <RewardsView currentUser={currentUser} familyMembers={familyMembers} language={language} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}