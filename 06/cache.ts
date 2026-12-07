export default class Cache<T> {
    private cache: Record<string, T> = {}

    get(key: string): T | undefined {
        if (Object.hasOwn(this.cache, key)) {
            return this.cache[key]
        }
        return undefined
    }

    set(key: string, value: T): void {
        this.cache[key] = value
    }

}
