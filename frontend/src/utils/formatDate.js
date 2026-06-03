import { format } from 'date-fns';

export const formatDisplayDate = (date, pattern = 'PPP') => {
  return format(new Date(date), pattern);
};
