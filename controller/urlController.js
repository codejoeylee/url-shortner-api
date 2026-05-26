import { nanoid } from 'nanoid'; // Third-party library
import dayjs from 'dayjs'; // Second npm package
import relativeTime from 'dayjs/plugin/relativeTime.js';
import Url from '../model/Url.js';

dayjs.extend(relativeTime); // we need this for.fromNow() to work


// helper function to make sure we don't get duplicate codes
// just keeps trying until it finds one that isn't used yet
// RECURSION
const generateUniqueCode = async (attempts = 0) => {
  if (attempts > 5) {
    throw new Error('Failed to generate unique code'); // give up after 5 tries ,if we exced the limit we throw exception
  }
  const code = nanoid(6);
  const exists = await Url.findOne({ shortCode: code });
  return exists? generateUniqueCode(attempts + 1) : code; // Recursive call - try again if it exists
};

export const urlController = {
  // POST /shorten - NOW SAVES shortUrl TO DB
  async shorten(req, reply) {
    const { url } = req.body;
    
    // basic check to make sure it's actually a URL
    if (!url ||!url.startsWith('http')) {
      throw new Error('Valid URL required'); 
    }

    const shortCode = await generateUniqueCode(); // Uses recursion - get unique code
    const shortUrl = `${process.env.BASE_URL}/${shortCode}`; // Build full URL

    // Save shortUrl to database
    const doc = await Url.create({
      originalUrl: url,
      shortCode,
      shortUrl 
    });

    console.log(`Shortened: ${url} -> ${shortUrl}`); //we log it so we can see what happened
    return {
      shortUrl: doc.shortUrl,
      shortCode: doc.shortCode,
      originalUrl: doc.originalUrl
    };
  },

  // GET /:code - redirect to the real URL and count the click
  async redirect(req, reply) {
    const { code } = req.params;

    //we update clicks and log in one shot so it actually saves
    const urlDoc = await Url.findOneAndUpdate(
      { shortCode: code },
      {
        $inc: { clicks: 1 }, // add 1 to clicks
        $push: { // add this click to the log
          clickLog: {
            timestamp: new Date(),
            userAgent: req.headers['user-agent'] || 'Unknown'
          }
        }
      },
      { returnDocument: "after" } // get the updated doc back
    );

    if (!urlDoc) throw new Error('Short URL not found'); 

    console.log(`Redirect: ${code}, clicks: ${urlDoc.clicks}`); // check if clicks are going up 
    return reply.redirect(urlDoc.originalUrl); // send them to the real site
  },

  // GET /stats/:code - show stats for a short link
  async getStats(req, reply) {
    const urlDoc = await Url.findOne({ shortCode: req.params.code });
    if (!urlDoc) throw new Error('Not found'); 

    // group clicks by day - map to dates then count them
    const clicksByDay = urlDoc.clickLog
   .map(log => dayjs(log.timestamp).format('YYYY-MM-DD')) // turn timestamps into YYYY-MM-DD
   .reduce((acc, date) => { //reduce - count how many per day
        acc[date] = (acc[date] || 0) + 1;
        return acc;
      }, {});

    // filter for just the last 7 days
    const last7Days = urlDoc.clickLog
   .filter(log => dayjs(log.timestamp).isAfter(dayjs().subtract(7, 'day'))) 
   .length;

    console.log(`Stats for ${req.params.code}`); 

    return {
      shortCode: req.params.code,
      shortUrl: urlDoc.shortUrl, 
      totalClicks: urlDoc.clicks,
      last7Days,
      clicksByDay,
      created: dayjs(urlDoc.createdAt).format('MMM D, YYYY')
    };
  },

  // GET / - list everything
  async listAll(req, reply) {
    const urls = await Url.find().sort({ createdAt: -1 });
    const result = urls.map(u => ({ //.map() ES6 function - to clean up the response
      shortCode: u.shortCode,
      shortUrl: u.shortUrl, 
      originalUrl: u.originalUrl,
      clicks: u.clicks,
      created: dayjs(u.createdAt).format('MMM D, YYYY')
    }));
    console.log(`Listed ${result.length} URLs`); 
    return result;
  },

  // GET /urls - get all the shortened urls we have
  async getAllShortened(req, reply) {
    const urls = await Url.find().sort({ createdAt: -1 });

    const result = urls
   .filter(u => u.shortUrl) // only ones that have a shortUrl
   .map(u => ({ // format the response
        id: u._id,
        shortUrl: u.shortUrl, // From DB
        shortCode: u.shortCode,
        originalUrl: u.originalUrl,
        clicks: u.clicks,
        createdAt: dayjs(u.createdAt).fromNow()
      }));

    console.log(`Returning ${result.length} shortened URLs`); 
    return {
      count: result.length,
      urls: result
    };
  }
};