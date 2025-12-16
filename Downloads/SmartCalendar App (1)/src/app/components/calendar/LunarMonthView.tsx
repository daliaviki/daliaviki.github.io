import { format } from 'date-fns';
import { Lunar } from 'lunar-javascript';
import { getLunarDayInfo } from './lunarUtils';

interface Props {
  dates: Date[];
  eventsForDay: (date: Date) => any[];
}

export function LunarMonthView({ dates, eventsForDay }: Props) {
  return (
    <div className="grid grid-cols-7 gap-1">
      {dates.map(date => {
        const { lunarDay, solarTerm } = getLunarDayInfo(date);
        const events = eventsForDay(date);

        return (
          <div
            key={date.toISOString()}
            className="aspect-square border rounded-lg p-2
                       bg-red-50 border-red-200 text-red-700"
          >
            <div className="text-lg font-bold text-center">
              {lunarDay}
            </div>

            <div className="text-[10px] text-center text-red-500">
              {format(date, 'M/d')}
            </div>

            {solarTerm && (
              <div className="text-[10px] text-center font-medium text-red-600">
                {solarTerm}
              </div>
            )}

            <div className="mt-1 space-y-1">
              {events.map(e => (
                <div
                  key={e.id}
                  className="text-[10px] px-1 py-0.5 rounded bg-red-400 text-white truncate"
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
