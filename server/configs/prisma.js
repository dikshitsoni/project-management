import { config } from 'dotenv'
import { PrismaNeon } from '@prisma/adapter-neon'
import { PrismaClient } from './generated/prisma/client'
import { neonConfig } from '@neondatabase/serverless'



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