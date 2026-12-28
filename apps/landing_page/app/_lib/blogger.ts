export type BlogSourceId = "tech" | "life";

export interface BlogSourceConfig {
	id: BlogSourceId;
	name: string;
	domain: string;
	url: string;
	blogId: string;
}

export interface BlogArticle {
	id: string;
	title: string;
	url: string;
	publishedAt: string;
	excerpt: string;
	tags: string[];
	thumbnail: string | null;
	source: {
		id: BlogSourceId;
		name: string;
		url: string;
	};
}

export interface FetchArticlesResult {
	articles: BlogArticle[];
	provider: "blogger-v3" | "blogger-feed";
	failedSources: BlogSourceId[];
}

export const BLOG_SOURCES: readonly BlogSourceConfig[] = [
	{
		id: "tech",
		name: "Tech Blog",
		domain: "tech.rpratama.web.id",
		url: "https://tech.rpratama.web.id",
		blogId: process.env.BLOGGER_TECH_BLOG_ID || "6053339196833285316",
	},
	{
		id: "life",
		name: "Life Blog",
		domain: "life.rpratama.web.id",
		url: "https://life.rpratama.web.id",
		blogId: process.env.BLOGGER_LIFE_BLOG_ID || "8014096203740339309",
	},
] as const;

const REVALIDATE_SECONDS = 3600;
const REQUEST_TIMEOUT_MS = 8000;
const EXCERPT_MAX_LENGTH = 160;

interface BloggerV3Post {
	id: string;
	title?: string;
	url?: string;
	published?: string;
	content?: string;
	labels?: string[];
	images?: Array<{ url?: string }>;
}

interface BloggerV3PostsResponse {
	items?: BloggerV3Post[];
}

interface BloggerFeedEntry {
	id?: { $t?: string };
	title?: { $t?: string };
	published?: { $t?: string };
	summary?: { $t?: string };
	content?: { $t?: string };
	link?: Array<{ rel?: string; href?: string }>;
	category?: Array<{ term?: string }>;
	media$thumbnail?: { url?: string };
}

interface BloggerFeedResponse {
	feed?: {
		entry?: BloggerFeedEntry[];
	};
}

const NAMED_HTML_ENTITIES: Record<string, string> = {
	"&nbsp;": " ",
	"&amp;": "&",
	"&lt;": "<",
	"&gt;": ">",
	"&quot;": '"',
	"&#39;": "'",
	"&apos;": "'",
	"&mdash;": "—",
	"&ndash;": "–",
	"&hellip;": "…",
	"&rsquo;": "’",
	"&lsquo;": "‘",
	"&rdquo;": "”",
	"&ldquo;": "“",
};

function decodeHtmlEntities(text: string): string {
	return text
		.replace(
			/&(?:nbsp|amp|lt|gt|quot|#39|apos|mdash|ndash|hellip|rsquo|lsquo|rdquo|ldquo);/gi,
			(match) => NAMED_HTML_ENTITIES[match.toLowerCase()] ?? match,
		)
		.replace(/&#(\d+);/g, (_, code: string) => {
			const parsed = Number.parseInt(code, 10);
			return Number.isNaN(parsed) ? "" : String.fromCodePoint(parsed);
		})
		.replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => {
			const parsed = Number.parseInt(hex, 16);
			return Number.isNaN(parsed) ? "" : String.fromCodePoint(parsed);
		});
}

function buildExcerpt(rawHtml: string | undefined): string {
	if (!rawHtml) return "";

	const plainText = decodeHtmlEntities(
		rawHtml
			.replace(/<style[\s\S]*?<\/style>/gi, " ")
			.replace(/<script[\s\S]*?<\/script>/gi, " ")
			.replace(/<[^>]+>/g, " "),
	)
		.replace(/\s+/g, " ")
		.trim();

	if (plainText.length <= EXCERPT_MAX_LENGTH) {
		return plainText;
	}

	const truncated = plainText.slice(0, EXCERPT_MAX_LENGTH);
	const lastSpace = truncated.lastIndexOf(" ");
	const cleanCut =
		lastSpace > EXCERPT_MAX_LENGTH * 0.6
			? truncated.slice(0, lastSpace)
			: truncated;

	return `${cleanCut.trimEnd()}…`;
}

function upgradeThumbnailUrl(url: string | undefined): string | null {
	if (!url) return null;

	return url
		.replace(/\/s72[^/]*\//, "/w480-h320-c/")
		.replace(/=s72[^&]*/, "=w480-h320-c");
}

async function fetchJsonWithTimeout<T>(url: string): Promise<T> {
	const controller = new AbortController();
	const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

	try {
		const response = await fetch(url, {
			signal: controller.signal,
			next: { revalidate: REVALIDATE_SECONDS },
			headers: {
				Accept: "application/json",
			},
		});

		if (!response.ok) {
			throw new Error(`HTTP ${response.status} ${response.statusText}`);
		}

		return (await response.json()) as T;
	} finally {
		clearTimeout(timeoutId);
	}
}

async function fetchFromBloggerV3(
	source: BlogSourceConfig,
	apiKey: string,
	maxResults: number,
): Promise<BlogArticle[]> {
	const params = new URLSearchParams({
		key: apiKey,
		maxResults: String(maxResults),
		fetchBodies: "true",
		fetchImages: "true",
		status: "live",
	});

	const endpoint = `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(
		source.blogId,
	)}/posts?${params.toString()}`;

	const data = await fetchJsonWithTimeout<BloggerV3PostsResponse>(endpoint);
	const items = data.items ?? [];

	return items
		.filter((post): post is BloggerV3Post & { url: string; title: string } =>
			Boolean(post.url && post.title),
		)
		.map((post) => ({
			id: `${source.id}-${post.id}`,
			title: decodeHtmlEntities(post.title).trim(),
			url: post.url,
			publishedAt: post.published ?? "",
			excerpt: buildExcerpt(post.content),
			tags: (post.labels ?? []).slice(0, 3),
			thumbnail: upgradeThumbnailUrl(post.images?.[0]?.url),
			source: {
				id: source.id,
				name: source.name,
				url: source.url,
			},
		}));
}

async function fetchFromBloggerFeed(
	source: BlogSourceConfig,
	maxResults: number,
): Promise<BlogArticle[]> {
	const params = new URLSearchParams({
		alt: "json",
		"max-results": String(maxResults),
	});

	const endpoint = `https://${source.domain}/feeds/posts/summary?${params.toString()}`;
	const data = await fetchJsonWithTimeout<BloggerFeedResponse>(endpoint);
	const entries = data.feed?.entry ?? [];

	const articles: BlogArticle[] = [];

	for (const entry of entries) {
		const url = entry.link?.find((link) => link.rel === "alternate")?.href;
		const title = entry.title?.$t?.trim();
		if (!url || !title) continue;

		articles.push({
			id: `${source.id}-${entry.id?.$t ?? url}`,
			title: decodeHtmlEntities(title),
			url,
			publishedAt: entry.published?.$t ?? "",
			excerpt: buildExcerpt(entry.summary?.$t ?? entry.content?.$t),
			tags: (entry.category ?? [])
				.map((category) => category.term?.trim())
				.filter((term): term is string => Boolean(term))
				.slice(0, 3),
			thumbnail: upgradeThumbnailUrl(entry.media$thumbnail?.url),
			source: {
				id: source.id,
				name: source.name,
				url: source.url,
			},
		});
	}

	return articles;
}

async function fetchSourceArticles(
	source: BlogSourceConfig,
	apiKey: string | undefined,
	maxResults: number,
): Promise<BlogArticle[]> {
	if (apiKey) {
		try {
			return await fetchFromBloggerV3(source, apiKey, maxResults);
		} catch (error) {
			console.warn(
				`[blogger] Blogger API v3 failed for ${source.domain}, falling back to JSON feed:`,
				error,
			);
		}
	}

	return fetchFromBloggerFeed(source, maxResults);
}

export async function getBlogArticles(
	maxPerBlog = 10,
): Promise<FetchArticlesResult> {
	const apiKey = process.env.BLOGGER_API_KEY?.trim() || undefined;

	const settled = await Promise.allSettled(
		BLOG_SOURCES.map(async (source) => ({
			source,
			articles: await fetchSourceArticles(source, apiKey, maxPerBlog),
		})),
	);

	const articles: BlogArticle[] = [];
	const failedSources: BlogSourceId[] = [];

	settled.forEach((result, index) => {
		if (result.status === "fulfilled") {
			articles.push(...result.value.articles);
		} else {
			const failed = BLOG_SOURCES[index];
			failedSources.push(failed.id);
			console.error(
				`[blogger] Failed to fetch articles from ${failed.domain}:`,
				result.reason,
			);
		}
	});

	articles.sort((a, b) => {
		const timeA = Date.parse(a.publishedAt) || 0;
		const timeB = Date.parse(b.publishedAt) || 0;
		return timeB - timeA;
	});

	return {
		articles,
		provider: apiKey ? "blogger-v3" : "blogger-feed",
		failedSources,
	};
}
