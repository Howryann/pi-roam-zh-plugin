// Verifies every built-in plugin catalog and the base's things catalog is covered in `zh-Hans`, that `web.ts` loads
// cleanly with `Translations` and `PluginTexts`, and that every `PluginTexts` entry has a non-empty title and
// description.

import assert from "node:assert/strict";
import { it } from "node:test";
import {
	type Catalog,
	BACKGROUND_CONTEXT as context,
	createHost,
	createLanguage,
	defineFacet,
	type Messages,
	type P4Principal,
	Server,
	type Translation,
	Translations,
	thingsMessages as things,
	translationsFacet,
} from "@earendil-works/p4/v1";
import { messages as auth } from "@earendil-works/p4/v1/auth";
import { messages as backup } from "@earendil-works/p4/v1/backup";
import { messages as canvas } from "@earendil-works/p4/v1/canvas";
import { messages as coding } from "@earendil-works/p4/v1/coding";
import { messages as commands } from "@earendil-works/p4/v1/commands";
import { messages as contextTools } from "@earendil-works/p4/v1/context";
import { messages as control } from "@earendil-works/p4/v1/control";
import { messages as debug } from "@earendil-works/p4/v1/debug";
import { messages as docs } from "@earendil-works/p4/v1/docs";
import { messages as environments } from "@earendil-works/p4/v1/environments";
import { messages as files } from "@earendil-works/p4/v1/files";
import { messages as git } from "@earendil-works/p4/v1/git";
import { messages as harness } from "@earendil-works/p4/v1/harness";
import { messages as home } from "@earendil-works/p4/v1/home";
import { messages as htmlWidgets } from "@earendil-works/p4/v1/html-widgets";
import { messages as documents } from "@earendil-works/p4/v1/markdown-documents";
import { messages as mcp } from "@earendil-works/p4/v1/mcp";
import { messages as mentions } from "@earendil-works/p4/v1/mentions";
import { messages as modelTools } from "@earendil-works/p4/v1/model-tools";
import { messages as onboarding } from "@earendil-works/p4/v1/onboarding";
import { messages as ports } from "@earendil-works/p4/v1/ports";
import { messages as preferences } from "@earendil-works/p4/v1/preferences";
import { messages as prompt } from "@earendil-works/p4/v1/prompt";
import { messages as providers } from "@earendil-works/p4/v1/providers";
import { messages as publicAddress } from "@earendil-works/p4/v1/public-address";
import { messages as radius } from "@earendil-works/p4/v1/radius";
import { messages as search } from "@earendil-works/p4/v1/search";
import { messages as secrets } from "@earendil-works/p4/v1/secrets";
import { messages as sessions } from "@earendil-works/p4/v1/sessions";
import { messages as signIn } from "@earendil-works/p4/v1/sign-in";
import { messages as ssh } from "@earendil-works/p4/v1/ssh";
import { messages as subagents } from "@earendil-works/p4/v1/subagents";
import { messages as terminals } from "@earendil-works/p4/v1/terminals";
import { messages as thingsPage } from "@earendil-works/p4/v1/things";
import { messages as tools } from "@earendil-works/p4/v1/tools";
import { messages as transcript } from "@earendil-works/p4/v1/transcript";
import { messages as vcs } from "@earendil-works/p4/v1/vcs";
import { PluginTexts, type PluginTextsEntry } from "@earendil-works/p4/v1/web";
import { messages as chrome } from "@earendil-works/p4/v1/web/chrome";
import { messages as layout } from "@earendil-works/p4/v1/web/layout";
import { pluginTexts } from "../catalogs/plugins.ts";
import { catalogs } from "../catalogs.ts";
import zhHans from "../web.ts";

/** Every built-in catalog covered by this translation plugin. */
const sources: readonly Messages<string, Catalog>[] = [
	auth,
	backup,
	canvas,
	chrome,
	coding,
	commands,
	contextTools,
	control,
	debug,
	docs,
	documents,
	environments,
	files,
	git,
	harness,
	home,
	htmlWidgets,
	layout,
	mcp,
	mentions,
	modelTools,
	onboarding,
	ports,
	preferences,
	prompt,
	providers,
	publicAddress,
	radius,
	search,
	secrets,
	sessions,
	signIn,
	ssh,
	subagents,
	terminals,
	things,
	thingsPage,
	tools,
	transcript,
	vcs,
];

it("translates every key of every built-in plugin catalog into zh-Hans", () => {
	const byNamespace = new Map<string, Translation>();
	for (const entry of catalogs) {
		assert.equal(entry.locale, "zh-Hans", `${entry.namespace} must use locale zh-Hans`);
		assert.equal(byNamespace.has(entry.namespace), false, `duplicate catalog for ${entry.namespace}`);
		byNamespace.set(entry.namespace, entry);
	}
	const missing: string[] = [];
	const extra: string[] = [];
	let total = 0;
	for (const source of sources) {
		const translated = byNamespace.get(source.namespace)?.messages ?? {};
		const english = source.translations[0]!.messages;
		for (const [key, value] of Object.entries(english)) {
			total++;
			const text = translated[key];
			if (!Object.hasOwn(translated, key) || typeof text !== typeof value || text === "")
				missing.push(`${source.namespace}.${key}`);
		}
		for (const key of Object.keys(translated)) {
			if (!Object.hasOwn(english, key)) extra.push(`${source.namespace}.${key}`);
		}
		byNamespace.delete(source.namespace);
	}
	assert.deepEqual([...byNamespace.keys()], [], "catalogs must only name existing namespaces");
	assert.equal(missing.length, 0, `Untranslated zh-Hans keys:\n${missing.join("\n")}`);
	assert.equal(extra.length, 0, `Unknown zh-Hans keys:\n${extra.join("\n")}`);
	console.log(`zh-Hans: ${total} keys across ${sources.length} namespaces, 0 untranslated`);
});

it("contributes zh-Hans catalogs and PluginTexts through Translations", async () => {
	const host = createHost<P4Principal>({
		address: Server(),
		principal: { kind: "server" },
		onError: (error) => assert.fail(JSON.stringify(error)),
	});
	try {
		const loaded = await host.load(
			[
				{ name: "chord.translations", facet: translationsFacet() },
				{
					name: "plugin-texts",
					facet: defineFacet((host) =>
						host.serve(PluginTexts, {
							compose: (table) =>
								new Map(
									table.flatMap(({ value }) =>
										value.map((entry: PluginTextsEntry) => [
											entry.locale,
											new Map(Object.entries(entry.plugins)),
										]),
									),
								),
						}),
					),
				},
				{ name: "howryann.zh", facet: zhHans },
				{
					name: "english",
					facet: defineFacet((_host, self) =>
						self.contribute(
							Translations,
							sources.flatMap((source) => source.translations),
						),
					),
				},
			],
			context,
		);
		assert.deepEqual(loaded.failed, []);
		const texts = (await host.registry(PluginTexts, context)).value;
		assert.ok(texts.get("zh-Hans")?.get("pi.markdown-documents")?.title);
		const index = (await host.registry(Translations, context)).value;
		assert.deepEqual(index.locales, ["en", "zh-Hans"]);
		const language = createLanguage("zh-Hans", index, (report) => assert.fail(JSON.stringify(report)));
		assert.ok(chrome.in(language)("language").length > 0);
		assert.ok(docs.in(language)("kindTitle").length > 0);
		assert.ok(search.in(language)("searchMessagesFor", "计划").includes("计划"));
		assert.ok(thingsPage.in(language)("days", 3).includes("3"));
		const at = new Date(2026, 10, 3, 14, 5).getTime();
		assert.ok(backup.in(language)("since", at).length > 0);
		const t = transcript.in(language);
		assert.ok(t("costLessThan", 0.01).includes("0.01"));
		assert.ok(t("costCents", 12.4).includes("12.40"));
		assert.ok(t("costDollars", 100.4).includes("100"));
		assert.ok(t("costFigureName", 0.031).includes("0.031"));
	} finally {
		await host.close(context);
	}
});

it("gives every listed built-in plugin a non-empty zh-Hans title and description", () => {
	assert.equal(pluginTexts.locale, "zh-Hans");
	assert.ok(Object.keys(pluginTexts.plugins).length >= 40);
	for (const [name, words] of Object.entries(pluginTexts.plugins))
		assert.ok(
			words.title !== undefined && words.title !== "" && words.description !== undefined && words.description !== "",
			name,
		);
});
