import { format, isToday } from 'date-fns';
import { getLunarDayInfo } from './lunarUtils';

interface Props {
  dates: Date[];
  eventsForDay: (date: Date) => any[];
}

export function GregorianMonthView({ dates, eventsForDay }: Props) {
  return (
    <div className="grid grid-cols-7 gap-1">
      {dates.map(date => {
        const { lunarDay, solarTerm } = getLunarDayInfo(date);
        const events = eventsForDay(date);

        return (
          <div
            key={date.toISOString()}
            className={`aspect-square border rounded-lg p-2
              ${isToday(date)
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:bg-gray-50'}
            `}
          >
            <div className="flex justify-between text-sm">
              <span className={isToday(date) ? 'font-bold text-blue-600' : ''}>
                {format(date, 'd')}
              </span>
            </div>

            <div className="text-[10px] text-gray-500">
              <div className="text-amber-600">
                {solarTerm || lunarDay}
              </div>
            </div>

            <div className="mt-1 space-y-1">
              {events.slice(0, 2).map(e => (
                <div
                  key={e.id}
                  className="text-[10px] px-1 py-0.5 rounded text-white truncate"
                  style={{ backgroundColor: e.color }}
                >
                  {e.title}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
