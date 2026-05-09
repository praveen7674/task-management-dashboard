import dotenv from "dotenv";
import dns from "node:dns";
import { MongoClient, ServerApiVersion } from "mongodb";

dotenv.config();

const uri = process.env.MONGO_URI;
const customDnsServers = process.env.MONGO_DNS_SERVERS;

if (!uri) {
  throw new Error("MONGO_URI is not configured in server/.env");
}

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true
  }
});

if (customDnsServers) {
  const servers = customDnsServers
    .split(",")
    .map((server) => server.trim())
    .filter(Boolean);

  if (servers.length) {
    dns.setServers(servers);
  }
}

const pingMongo = async () => {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    // eslint-disable-next-line no-console
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    await client.close();
  }
};

pingMongo().catch((error) => {
  // eslint-disable-next-line no-console
  console.error("MongoDB ping failed:", error.message);
  process.exit(1);
});
