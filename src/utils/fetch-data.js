import dotenv from 'dotenv';
import GtfsRealtimeBindings from "gtfs-realtime-bindings";
import fetch from "node-fetch";
dotenv.config({ path: '.env' });

async function fetchData (url) {

    try {
        const response = await fetch(url, {
            headers: {
                "api_key": process.env.WMATA_API_KEY,
                // replace with your GTFS-realtime source's auth token
                // e.g. x-api-key is the header value used for NY's MTA GTFS APIs
            },
        });
    
        if (!response.ok) {
            const error = new Error(`${response.url}: ${response.status} ${response.statusText}`);
            error.response = response;

            console.error('Error fetching vehicle positions.', error);

            throw error;
        }
    
        const buffer = await response.arrayBuffer();
    
        const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
            new Uint8Array(buffer)
        );
    
        return feed;
    } catch (error) {
        console.error("Error fetching vehicle positions.", error);
    }

};

export default fetchData;