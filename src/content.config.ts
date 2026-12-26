import { defineCollection } from 'astro:content'
import { glob, file } from 'astro/loaders'
import { z } from 'astro/zod'
import { withLuma } from './luma'

// Fälten här måste matcha .pages.yml, som styr formulären i Pages CMS.

/**
 * Pages CMS sparar tider utan tidszon (t.ex. 2026-11-14T18:00). De tolkas som
 * svensk tid, oavsett i vilken tidszon sajten byggs.
 */
function stockholmTime(value: string): Date {
	if (/(Z|[+-]\d{2}:?\d{2})$/.test(value) || !value.includes('T')) return new Date(value)
	const asUtc = new Date(`${value}Z`)
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: 'Europe/Stockholm',
		hourCycle: 'h23',
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit'
	}).formatToParts(asUtc)
	const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
	const offset = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute')) - asUtc.valueOf()
	return new Date(asUtc.valueOf() - offset)
}

const eventDate = z.union([z.date(), z.string().transform(stockholmTime)])

const sidor = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/sidor' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		egen_sida: z.boolean().default(false),
		knapp_text: z.string().optional(),
		knapp_lank: z.string().optional(),
		// Läses av src/upplagg.mjs när Markdown byggs.
		fallbara: z.enum(['h2', 'h3']).optional(),
		sidokolumn: z.string().optional(),
		oppen: z.string().optional()
	})
})

const blogg = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blogg' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		author: z.string().optional(),
		description: z.string().optional(),
		image: z.string().optional(),
		// Shown under the cover image and used as its alt text.
		image_caption: z.string().optional()
	})
})

// Våra egna evenemang (Markdown-filerna) och de kommande i kalendern på Luma, se src/luma.ts.
const evenemang = defineCollection({
	loader: withLuma(glob({ pattern: '**/*.md', base: './src/content/evenemang' })),
	schema: z.object({
		title: z.string(),
		date: eventDate,
		// The date is set but not the time: shown without a time, and as an all-day event in calendars.
		time_tbd: z.boolean().default(false),
		location: z.string(),
		link: z.string().optional(),
		// Separate sign-up per place, for events in several cities. Shown as buttons beside link.
		signups: z.array(z.object({ place: z.string(), url: z.string() })).optional(),
		description: z.string().optional(),
		// Demonstrations and other big events: listed first on the start page and marked out in lists.
		featured: z.boolean().default(false),
		images: z.array(z.string()).optional()
	})
})

// Det vi har gjort: protester, möten med politiker, debattartiklar och liknande.
const insatser = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/insatser' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		location: z.string().optional(),
		siffra: z.string().optional(),
		bilder: z.array(z.string()).optional(),
		lankar: z.array(z.object({ text: z.string(), url: z.string() })).optional()
	})
})

// Läget just nu: korta, belagda händelser med källa. Visas i en rad på startsidan, nyast först.
const laget = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/laget' }),
	schema: z.object({
		date: z.coerce.date(),
		text: z.string(),
		source: z.string(),
		// Id:n i Belagt (pauseai-sverige.github.io/belagt) som notisen bygger på.
		belagt: z.array(z.string()).optional()
	})
})

// Lyft fram: det som ska synas överst på startsidan en begränsad tid, till exempel en demonstration.
const lyft = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/lyft' }),
	schema: z.object({
		title: z.string(),
		etikett: z.string().optional(),
		text: z.string(),
		knapp_text: z.string(),
		knapp_lank: z.string(),
		lank_text: z.string().optional(),
		lank: z.string().optional(),
		// A link down to the upcoming events on the start page, below the other links.
		events_link: z.boolean().default(false),
		// Photo shown beside the text; bild_alt describes it for screen readers.
		bild: z.string().optional(),
		bild_alt: z.string().optional(),
		// Sista dagen rutan visas, i svensk tid.
		visas_till: z.coerce.date()
	})
})

// Medlemmars egna ord om varför de engagerar sig. Kontaktpersoner visas också under
// Möt oss på startsidan.
const berattelser = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/berattelser' }),
	schema: z.object({
		namn: z.string(),
		date: z.coerce.date(),
		ort: z.string().optional(),
		bild: z.string().optional(),
		kontaktperson: z.boolean().optional(),
		roll: z.string().optional()
	})
})

// Mediehus som stöds av mejlbyggaren för att tipsa media
const medieHus = defineCollection({
  	loader: file('src/data/medie_hus.yml'),
  	schema: z.object({
		namn: z.string(),
		land: z.string().length(2),
		sprak: z.string().default('en'),
		skala: z.enum(['nationell', 'lokal', 'internationell']),
		webbsida: z.url().nullish(),
		tipsEmail: z.email().nullish(),
		senastVerifierad: z.coerce.date().optional(),
  	})
})

// Media appearances: articles, radio, TV and podcasts where PauseAI Sverige or someone speaking
// for it appears. Pages CMS edits the file as a list without ids, so the position becomes the id.
const medieframtradanden = defineCollection({
	loader: file('src/data/medieframtradanden.json', {
		parser: (text) => (JSON.parse(text) as Record<string, unknown>[]).map((entry, i) => ({ ...entry, id: String(i) }))
	}),
	schema: z.object({
		date: z.coerce.date(),
		outlet: z.string(),
		title: z.string(),
		url: z.url().optional(),
		people: z.string().optional(),
		kind: z.enum(['artikel', 'intervju', 'debattartikel', 'radio', 'tv', 'podd']),
		note: z.string().optional(),
		paywall: z.boolean().optional(),
		// Outlets with at least one featured entry are shown on the start page.
		featured: z.boolean().optional(),
		// Grey logo for the start page. Without one, the outlet's name is shown.
		logo: z.string().optional()
	})
})

export const collections = { sidor, blogg, evenemang, insatser, laget, lyft, berattelser, medieHus, medieframtradanden }
