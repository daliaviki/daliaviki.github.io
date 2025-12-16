import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { translations, Language } from '../utils/translations';
import { LunarMonth } from 'lunar-javascript';

import { GregorianMonthView } from './calendar/GregorianMonthView';
import { LunarMonthView } from './calendar/LunarMonthView';
import { getLunarMonthDates, getLunarHeader } from './calendar/lunarUtils';

interface CalendarViewProps {
  currentUser: any;
  familyMembers: any[];
  language: Language;
}

// Mock events data
const mockEvents = [
  { id: '1', title: '家长会', date: new Date(2024, 11, 18), memberId: '3', color: '#FFA500' },
  { id: '2', title: '钢琴课', date: new Date(2024, 11, 19), memberId: '4', color: '#9B59B6' },
  { id: '3', title: '医院体检', date: new Date(2024, 11, 20), memberId: '1', color: '#FF6B9D' },
  { id: '4', title: '足球训练', date: new Date(2024, 11, 21), memberId: '3', color: '#FFA500' },
  { id: '5', title: '周末聚餐', date: new Date(2024, 11, 22), memberId: '1', color: '#FF6B9D' },
];

export function CalendarView({ currentUser, familyMembers, language }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'month' | 'week' | 'day'>('month');
  const [calendarSystem, setCalendarSystem] = useState<'gregorian' | 'lunar'>('gregorian');
  const [selectedMember, setSelectedMember] = useState<string | null>(null);

  const t = translations[language];

  // Gregorian month dates
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const gregorianDates = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Event filtering
  const getEventsForDay = (date: Date) =>
    mockEvents.filter(
      event =>
        isSameDay(event.date, date) &&
        (!selectedMember || event.memberId === selectedMember)
    );

  const handlePrevMonth = () => {
  if (calendarSystem === 'gregorian') {
    setCurrentDate(subMonths(currentDate, 1));
  } else {
    const lunar = LunarMonth.fromDate(currentDate);
    const prev = lunar.getPrev();
    setCurrentDate(prev.getFirstDay());
  }
};

const handleNextMonth = () => {
  if (calendarSystem === 'gregorian') {
    setCurrentDate(addMonths(currentDate, 1));
  } else {
    const lunar = LunarMonth.fromDate(currentDate);
    const next = lunar.getNext();
    setCurrentDate(next.getFirstDay());
  }
};


  const handleToday = () => setCurrentDate(new Date());

  return (
    <div className="space-y-4">
      {/* Controls */}
      <Card>
        <CardContent className="pt-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Month Navigation */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={handlePrevMonth}>
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <h2
                className={`font-bold text-xl min-w-[200px] text-center ${
                  calendarSystem === 'lunar' ? 'text-red-600' : ''
                }`}
              >
                {calendarSystem === 'gregorian'
                  ? language === 'zh'
                    ? format(currentDate, 'yyyy年 M月', { locale: zhCN })
                    : format(currentDate, 'MMMM yyyy')
                  : getLunarHeader(currentDate)}
              </h2>

              <Button variant="outline" size="icon" onClick={handleNextMonth}>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Calendar System Toggle */}
            <div className="flex gap-1">
              <Button
                size="sm"
                variant={calendarSystem === 'gregorian' ? 'default' : 'outline'}
                onClick={() => setCalendarSystem('gregorian')}
              >
                公历
              </Button>
              <Button
                size="sm"
                variant={calendarSystem === 'lunar' ? 'default' : 'outline'}
                onClick={() => setCalendarSystem('lunar')}
                className="text-red-600 border-red-300"
              >
                农历
              </Button>
            </div>

            {/* View Mode */}
            <div className="flex gap-1">
              <Button
                size="sm"
                variant={viewMode === 'day' ? 'default' : 'outline'}
                onClick={() => setViewMode('day')}
              >
                {t.day}
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'week' ? 'default' : 'outline'}
                onClick={() => setViewMode('week')}
              >
                {t.week}
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'month' ? 'default' : 'outline'}
                onClick={() => setViewMode('month')}
              >
                {t.month}
              </Button>
            </div>
          </div>

          {/* Member Filter */}
          <div className="flex gap-2 flex-wrap">
            <Button
              size="sm"
              variant={selectedMember === null ? 'default' : 'outline'}
              onClick={() => setSelectedMember(null)}
            >
              {t.allMembers}
            </Button>
            {familyMembers.map(member => (
              <Button
                key={member.id}
                size="sm"
                variant={selectedMember === member.id ? 'default' : 'outline'}
                onClick={() => setSelectedMember(member.id)}
                className="gap-2"
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: member.color }} />
                {member.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Month View */}
      {viewMode === 'month' && (
        <Card>
          <CardContent className="pt-6">
            {calendarSystem === 'gregorian' ? (
              <GregorianMonthView
                dates={gregorianDates}
                eventsForDay={getEventsForDay}
              />
            ) : (
              <LunarMonthView
                dates={getLunarMonthDates(currentDate)}
                eventsForDay={getEventsForDay}
              />
            )}
          </CardContent>
        </Card>
      )}

      {/* Add Button */}
      {currentUser.role === 'parent' && (
        <Button className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg">
          <Plus className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
}
