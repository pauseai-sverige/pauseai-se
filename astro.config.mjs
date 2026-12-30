// @ts-check
import { defineConfig } from 'astro/config'
import { satteri } from '@astrojs/markdown-satteri'
import { upplagg } from './src/upplagg.mjs'
import { gamlaAdresser } from './src/gamla-adresser.mjs'

// Sajten ligger på pauseai.se. En PR förhandsvisas under en undermapp, '/pr-preview/<nummer>',
// som kontrollera.yml anger i BASE_PATH. Skripten i scripts/ läser site härifrån.
const site = 'https://pauseai.se'
// @ts-expect-error The project has no types for Node.
const base = process.env.BASE_PATH ?? ''

/** Lägger till base framför interna länkar och bilder i Markdown (t.ex. /faq). */
const baseLinks = {
	name: 'base-links',
	/** @param {any} node @param {any} ctx */
	link(node, ctx) {
		if (node.url.startsWith('/') && !node.url.startsWith('//')) ctx.setProperty(node, 'url', base + node.url)
	},
	/** @param {any} node @param {any} ctx */
	image(node, ctx) {
		if (node.url.startsWith('/') && !node.url.startsWith('//')) ctx.setProperty(node, 'url', base + node.url)
	}
}

export default defineConfig({
	site,
	base,
	trailingSlash: 'ignore',
	redirects: gamlaAdresser,
	markdown: {
		processor: satteri({ mdastPlugins: [baseLinks], hastPlugins: [upplagg] })
	}
})
