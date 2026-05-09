import mongoose from "mongoose";
import dns from "node:dns";

const redactMongoUri = (uri) => {
  if (!uri) {
    return "";
  }

  return uri.replace(/\/\/([^:]+):([^@]+)@/, "//$1:***@");
};

const configureMongoDns = () => {
  const dnsServersRaw = process.env.MONGO_DNS_SERVERS;
  if (!dnsServersRaw) {
    return;
  }

  const dnsServers = dnsServersRaw
    .split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  if (!dnsServers.length) {
    return;
  }

  dns.setServers(dnsServers);
  // eslint-disable-next-line no-console
  console.log(`Using custom DNS for MongoDB: ${dnsServers.join(", ")}`);
};

export const connectDB = async () => {
  const primaryUri = process.env.MONGO_URI;
  const fallbackUri = process.env.MONGO_URI_FALLBACK;

  if (!primaryUri) {
    throw new Error("MONGO_URI is not configured");
  }

  configureMongoDns();

  const urisToTry = fallbackUri ? [primaryUri, fallbackUri] : [primaryUri];
  let lastError;

  for (const uri of urisToTry) {
    try {
      await mongoose.connect(uri);
      // eslint-disable-next-line no-console
      console.log(`MongoDB connected (${redactMongoUri(uri)})`);
      return;
    } catch (error) {
      lastError = error;
      if (error.message.includes("querySrv ECONNREFUSED")) {
        // eslint-disable-next-line no-console
        console.error(
          "MongoDB SRV DNS lookup failed. Check DNS (8.8.8.8 / 1.1.1.1), firewall/VPN, or use MONGO_URI_FALLBACK."
        );
      }
    }
  }

  throw lastError;
};
