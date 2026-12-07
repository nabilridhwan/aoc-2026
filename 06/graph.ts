export default class Graph<T> {
    private representation: Map<T, T[]> = new Map<T, T[]>()

    public addNode(item: T) {
        // check if representation already has it
        if(!this.representation.has(item)){
            this.representation.set(item, [])
        }
    }

    public getEdgesOfNode(item: T): T[] {
        if (!this.representation.has(item)) {
            this.addNode(item)
        }

        return this.representation.get(item) || []
    }

    // Create a bilateral connection between item 1 and 2
    public addEdges(item1: T, item2: T) {

        if (this.getEdgesOfNode(item2).indexOf(item1) == -1) {
            // Add the item into the vertex
            this.representation.get(item2)?.push(item1)
        }

        if (this.getEdgesOfNode(item1).indexOf(item2) == -1) {
            // Add the item into the vertex
            this.representation.get(item1)?.push(item2)
        }

    }

    public getRepresentation() {
        return this.representation
    }

    public getNumberOfEdges(item: T) {
        return this.getEdgesOfNode(item).length
    }

}