class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n: number, edges: number[][]): boolean {
        const adjMat = {};
        const visited = new Set<number>();

        for (let i = 0; i < n; i++) {
            adjMat[i] = [];
        }

        for (const [from, to] of edges) {
            adjMat[from].push(to);
            adjMat[to].push(from);
        }

        function dfs(node: number, parent?: number) {
            if (visited.has(node)) return false;

            const list = adjMat[node];

            visited.add(node);

            for (const edge of list) {
                if (parent === undefined) {
                    const res = dfs(edge, node);
                    if (!res) return false;
                } else {
                    if (edge != parent) {
                        const res = dfs(edge, node);
                        if (!res) return false;
                    }
                }
            }

            return true;
        }

        const res = dfs(0)

        if(visited.size !== n) return false
        if(!res) return false
        return true
    }
}
