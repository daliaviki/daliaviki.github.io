import { Lunar, LunarMonth } from 'lunar-javascript';

/**
 * Returns all Gregorian dates for the current lunar month.
 */
export function getLunarMonthDates(date: Date): Date[] {
  const lunar = Lunar.fromDate(date);

  const year = lunar.getYear();
  const month = lunar.getMonth();
  const isLeap = lunar.isLeap();

  const lunarMonth = LunarMonth.fromYm(year, month, isLeap);
  const days = lunarMonth.getDays();

  return days.map(day =>
    Lunar.fromYmd(year, month, day, isLeap).getSolar()
  );
}

/**
 * Returns formatted lunar header text.
 */
export function getLunarHeader(date: Date): string {
  const lunar = Lunar.fromDate(date);

  return `${lunar.getYearInChinese()}年 ${lunar.getMonthInChinese()}月${
    lunar.isLeap() ? '（闰月）' : ''
  }`;
}

/**
 * Returns lunar day + solar term (if exists).
 */
export function getLunarDayInfo(date: Date) {
  const lunar = Lunar.fromDate(date);

  return {
    lunarDay: lunar.getDayInChinese(),
    solarTerm: lunar.getJieQi()
  };
}
