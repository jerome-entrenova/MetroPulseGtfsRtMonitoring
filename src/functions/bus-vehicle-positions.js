import { app } from '@azure/functions';
import fetchData from '../utils/fetch-data.js';

app.timer('bus-vehicle-positions', {
  schedule: '0 */5 * * * *',
  handler: async (myTimer, context) => {
    const data = await fetchData(process.env.WMATA_BUS_GTFS_VEHICLE_POSITIONS_URL);

    if(!data.entity.length) {
      throw new Error('No bus vehicle positions data found', {
        status: 500,
      })
    }

    return {
      status: 200,
    }
  }
});
