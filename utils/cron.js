const cron = require('node-cron');
const { createClient } = require('@supabase/supabase-js');
const Job = require('../models/jobModel');

// Initialize Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

let supabase;
if (supabaseUrl && supabaseKey && supabaseUrl !== 'your_supabase_url_here') {
  supabase = createClient(supabaseUrl, supabaseKey);
} else {
  console.warn("Supabase credentials not fully configured in backend .env. Image deletion on expiration will be skipped.");
}

const startCron = () => {
  // Run every minute
  cron.schedule('* * * * *', async () => {
    try {
      // Find expired jobs
      const expiredJobs = await Job.find({ expiresAt: { $lt: new Date() } });

      for (const job of expiredJobs) {
        console.log(`Processing expired job: ${job.title}`);
        
        if (job.posterImage && supabase) {
          // Extract file path from Supabase URL
          // Example URL: https://nzrsfmyomsmbozxjmcww.supabase.co/storage/v1/object/public/jobs/posters/filename.jpg
          const urlParts = job.posterImage.split('/jobs/');
          if (urlParts.length > 1) {
            const filePath = urlParts[1]; // "posters/filename.jpg"
            
            const { error } = await supabase.storage.from('jobs').remove([filePath]);
            if (error) {
              console.error(`Failed to delete image for job ${job._id}:`, error.message);
            } else {
              console.log(`Deleted image ${filePath} from Supabase`);
            }
          }
        }
        
        // Delete job from MongoDB
        await Job.findByIdAndDelete(job._id);
        console.log(`Deleted expired job from DB: ${job.title}`);
      }
    } catch (error) {
      console.error('Error in expiration cron job:', error.message);
    }
  });
};

module.exports = startCron;
