const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
const timezone = require('dayjs/plugin/timezone');

dayjs.extend(utc); dayjs.extend(timezone);

export { dayjs }

export const subscriptionMonth = dayjs().add(1, 'month').format('YYYY-MM-DD') 
export const subscriptionYear = dayjs().add(1, 'year').format('YYYY-MM-DD') 