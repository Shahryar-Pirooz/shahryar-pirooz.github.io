import type { BlogPost } from "~/types/blog";

const PAGE_SIZE = 8;
const SEARCH_DEBOUNCE_MS = 300;

function normalize(value: string): string {
    return value.trim().toLowerCase();
}

function toDate(value: Date | string | number): Date {
    return value instanceof Date ? value : new Date(value);
}

function matchesQuery(post: BlogPost, query: string): boolean {
    if (!query) {
        return true;
    }

    return (
        normalize(post.title).includes(query) ||
        normalize(post.description).includes(query) ||
        post.tags.some((tag) => normalize(tag).includes(query))
    );
}

export function useBlogListing() {
    const { data, status, pending } = useAsyncData("blog-listing", () =>
        queryCollection("blog").order("date", "DESC").all(),
    );

    const posts = computed<BlogPost[]>(() =>
        (data.value ?? []).map((article) => ({
            path: article.path,
            title: article.title ?? "Untitled",
            description: article.description ?? "",
            date: toDate(article.date),
            updatedAt: article.updatedAt
                ? toDate(article.updatedAt)
                : undefined,
            author: article.author ?? "Ess",
            cover: article.cover,
            tags: article.tags ?? [],
        })),
    );

    const query = ref("");
    const debouncedQuery = ref("");
    let debounceTimer: ReturnType<typeof setTimeout> | undefined;

    watch(query, (value) => {
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        debounceTimer = setTimeout(() => {
            debouncedQuery.value = normalize(value);
        }, SEARCH_DEBOUNCE_MS);
    });

    onBeforeUnmount(() => {
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }
    });

    const pageSize = PAGE_SIZE;
    const currentPage = ref(1);

    const filtered = computed(() =>
        posts.value.filter((post) => matchesQuery(post, debouncedQuery.value)),
    );

    const totalItems = computed(() => filtered.value.length);
    const totalPages = computed(() =>
        Math.max(1, Math.ceil(totalItems.value / pageSize)),
    );

    watch(totalPages, (pages) => {
        if (currentPage.value > pages) {
            currentPage.value = pages;
        }
    });

    watch(debouncedQuery, () => {
        currentPage.value = 1;
    });

    const visible = computed(() => {
        const start = (currentPage.value - 1) * pageSize;
        return filtered.value.slice(start, start + pageSize);
    });

    const hasPosts = computed(() => posts.value.length > 0);
    const hasResults = computed(() => totalItems.value > 0);

    return {
        posts,
        query,
        debouncedQuery,
        currentPage,
        pageSize,
        filtered,
        totalItems,
        totalPages,
        visible,
        hasPosts,
        hasResults,
        status,
        pending,
    };
}
