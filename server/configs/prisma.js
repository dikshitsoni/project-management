import 'dotenv/config'
import { PrismaNeon } from '@prisma/adapter-neon'
import { PrismaClient } from '@prisma/client'
import { neonConfig } from '@neondatabase/serverless'
import ws from 'ws'

neonConfig.webSocketConstructor = ws

//To work in edge environments (Cloudflare Workers, Vercel Edge, etc.), enable querying over fetch
//neonConfig.poolQueryViaFetch = true

//Type definitions
//declare global {
// var prisma: PrismaClient | undefined
//}

const adapter = new PrismaNeon({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

export default prisma;
