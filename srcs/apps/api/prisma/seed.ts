// based on https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding seed.ts

import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
	const achivements = [
		{code: 'FIRST_SESSION', xpReward: 10, icon: '/ruta/al/icono.png'},
		{code: '10_HOURS', xpReward: 30, icon: ''},
		{code: '50_HOURS', xpReward: 150, icon: ''},
		{code: '100_HOURS', xpReward: 300, icon: ''},
		{code: '3_DAYS_STREAK', xpReward: 30, icon: ''},
		{code: '7_DAYS_STREAK', xpReward: 80, icon: ''},
		{code: '30_DAYS_STREAK', xpReward: 300, icon: ''},
		{code: '4_SESSIONS_DAY', xpReward: 40, icon: ''},
		{code: '3_HOURS_DAY', xpReward: 30, icon: ''},
		{code: '8_AM_RISER', xpReward: 20, icon: ''},
		{code: 'NIGHT_OWL', xpReward: 20, icon: ''},
		{code: 'FIRST_FRIEND', xpReward: 20, icon: ''},
		{code: '5_FRIENDS', xpReward: 90, icon: ''},
		{code: '25_TASKS_COMPLETED', xpReward: 50, icon: ''}
	]

	for( const i of achivements )
	{
		await prisma.achievement.upsert({
			where: { code: i.code },
			update: { xpReward: i.xpReward, icon: i.icon},
			create: i
		});

	}
	console.log(`Seed of achivements`);
}
main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });