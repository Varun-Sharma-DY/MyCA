import { calendarRepository } from '../repositories/calendarRepository';
import { CalendarDeadline, CalendarFilterRange } from '../types';
import { getReferenceDate } from './clock';

export const calendarService = {
  async getDeadlines(businessId: string): Promise<CalendarDeadline[]> {
    const res = await calendarRepository.getDeadlines(businessId);
    return res.data;
  },

  filterDeadlines(deadlines: CalendarDeadline[], range: CalendarFilterRange): CalendarDeadline[] {
    const today = getReferenceDate(); // Demo anchor lives in config/appConfig.ts
    
    return deadlines.filter(d => {
      const dueDate = new Date(d.dueDate);
      const diffDays = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

      switch (range) {
        case 'TODAY':
          return diffDays === 0;
        case 'THIS_WEEK':
          return diffDays >= -2 && diffDays <= 7;
        case 'THIS_MONTH':
          return diffDays >= -7 && diffDays <= 30;
        case 'ALL_UPCOMING':
        default:
          return true;
      }
    });
  }
};
