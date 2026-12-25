import {  createHash } from 'node:crypto';
import { prisma } from '../../lib/prisma.ts'


export async function whoAreYou(sessionCookie: string | undefined){
	if (sessionCookie === undefined)
		return null;

	const tokenHashed = createHash('sha256').update(sessionCookie).digest('hex');
	
	const session = await prisma.session.findUnique({
		where: {tokenHash: tokenHashed},
		select: { expiresAt: true , userId: true}});
	if (session && session.expiresAt > new Date( Date.now()))
		return await prisma.user.findUnique({
			where: { id: session.userId},
			select: {
				id: true,
				email: true,
				username: true,
				passwordHash: false,
				level: true,
				xp:true,
				locale: true,
				timezone: true,
				avatarPath: true
			}
		})
	else
		return null;
}		