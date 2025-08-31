export function getBookPayload({
    id = Math.floor(Math.random() * 100000),
    name = `book_${Date.now()}`,
    author = "abhishek",
    published_year = 1990,
    book_summary = "test book",
    ...overrides
}: Partial<Record<string, any>> = {}) {
    return {
        id,
        name,
        author,
        published_year,
        book_summary,
        ...overrides,
    };
}