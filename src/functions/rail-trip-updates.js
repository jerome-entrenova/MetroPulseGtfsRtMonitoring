import { app } from '@azure/functions';
import fetchData from '../utils/fetch-data.js';

app.timer('rail-trip-updates', {
  schedule: '0 */5 * * * *',
  handler: async (myTimer, context) => {
    const data = await fetchData(process.env.WMATA_RAIL_GTFS_TRIP_UPDATES_URL);

    if(!data.entity.length) {
      throw new Error('No rail trip updates data found', {
        status: 500,
      })
    }

    return {
      status: 200,
    }
  }
});
