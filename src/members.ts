// Fetches the number of members in Sweden from PauseAI Global's CRM at build time.
// The site rebuilds nightly, so the number is at most about a day old.

import { z } from 'astro/zod'

const TOTALS_URL = 'https://crm.pauseai.info/civicrm/pauseai/public-totals'

const count = z.number().int().nonnegative()
const totalsSchema = z.object({
	counted_at: z.coerce.date(),
	chapter_members: z.array(
		z.object({
			country_codes: z.array(z.string()),
			members: count,
			history: z.array(z.object({ month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), members: count }))
		})
	)
})

export interface MemberStats {
	/** Rounded down to the nearest 10 by the CRM. */
	members: number
	countedAt: Date
	/** Totals at the end of each month, oldest first. The current month is dated `countedAt`. */
	history: { date: Date; members: number }[]
}

export function parseTotals(json: unknown): MemberStats {
	const totals = totalsSchema.parse(json)
	const sweden = totals.chapter_members.find((chapter) => chapter.country_codes.includes('SE'))
	if (!sweden) throw new Error('no entry for SE')
	const countedAt = totals.counted_at
	return {
		members: sweden.members,
		countedAt,
		history: sweden.history
			.map(({ month, members }) => {
				const [year, monthNumber] = month.split('-').map(Number)
				const monthEnd = Date.UTC(year, monthNumber, 1) - 1
				return { date: new Date(Math.min(monthEnd, countedAt.valueOf())), members }
			})
			.sort((a, b) => a.date.valueOf() - b.date.valueOf())
	}
}

/** Returns undefined if the CRM does not answer as expected, so that the site still builds. */
export async function fetchMemberStats(): Promise<MemberStats | undefined> {
	try {
		const response = await fetch(TOTALS_URL, { signal: AbortSignal.timeout(15_000) })
		if (!response.ok) throw new Error(`HTTP ${response.status}`)
		return parseTotals(await response.json())
	} catch (error) {
		console.warn(`Could not fetch the number of members: ${error}`)
		return undefined
	}
}
