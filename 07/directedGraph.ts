export default class DirectedGraph<T> {
    private representation: Map<T, { in: Set<T>, out: Set<T> }> = new Map()

    public addNode(item: T) {
        // check if representation already has it
        if (!this.representation.has(item)) {
            this.representation.set(item, {
                in: new Set(),
                out: new Set()
            })
        }
    }

    public getEdgesOfNode(item: T): {in: Set<T>, out: Set<T>} | undefined {
        return this.representation.get(item) || undefined
    }

    // Create a bilateral connection between item 1 and 2
    public addEdges(from: T, to: T) {
        this.addNode(from);
        this.addNode(to)

        this.representation.get(from)?.out.add(to)
        this.representation.get(to)?.in.add(from)

    }

    public getRepresentation() {
        return this.representation
    }

    // public getNumberOfEdges(item: T) {
    //     return this.getEdgesOfNode(item).length
    // }

    public getIncoming(node: T) {
        return this.representation.has(node) ? [...this.representation.get(node)!.in] : [];
    }

    public getOutgoing(node: T) {
        return this.representation.has(node) ? [...this.representation.get(node)!.out] : [];
    }

}