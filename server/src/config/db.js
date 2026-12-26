import dns from 'dns';
import mongoose from 'mongoose';

const maskMongoUri = (uri) => uri.replace(/(\/\/[^:]+:)[^@]+(@)/, '$1***$2');

const isSrvDnsError = (error) => {
  const msg = error?.message || '';
  return (
    msg.includes('querySrv ENOTFOUND') ||
    msg.includes('querySrv ETIMEOUT') ||
    msg.includes('querySrv EREFUSED') ||
    msg.includes('querySrv ECONNREFUSED')
  );
};

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/resumematch';

  if (uri.includes('<db_password>')) {
    console.warn('[Database Notice] MONGODB_URI contains placeholder "<db_password>".');
    console.log('[Database Notice] Operating in resilient in-memory storage mode. Replace "<db_password>" in server/.env with your actual Atlas password to persist to MongoDB.');
    return;
  }

  const maxAttempts = uri.startsWith('mongodb+srv://') ? 3 : 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const conn = await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000
      });
      console.log(`[Database] MongoDB Connected successfully: ${conn.connection.host}`);
      return;
    } catch (error) {
      const canRetryDns = attempt < maxAttempts && isSrvDnsError(error);

      if (canRetryDns) {
        console.warn(`[Database Warning] SRV DNS lookup failed (attempt ${attempt}/${maxAttempts}): ${error.message}. Retrying with public DNS fallback (8.8.8.8, 1.1.1.1)...`);
        try {
          dns.setServers(['8.8.8.8', '1.1.1.1']);
        } catch {
          // Ignore if setting DNS servers is disallowed in this environment
        }
        await new Promise((resolve) => setTimeout(resolve, 1500));
        continue;
      }

      console.warn(`[Database Warning] Could not connect to MongoDB at ${maskMongoUri(uri)}: ${error.message}`);
      if (isSrvDnsError(error)) {
        console.warn('[Database Hint] The Atlas cluster hostname could not be resolved. Check your internet/DNS connection and verify the cluster is resumed (not paused/deleted) in MongoDB Atlas.');
      }
      console.log('[Database Notice] Operating in resilient in-memory storage mode. Provide a valid MONGODB_URI in server/.env to persist to MongoDB.');
      return;
    }
  }
};
