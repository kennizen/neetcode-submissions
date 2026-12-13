class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n: number, edges: number[][]): number {
        const res = [];
        const adjMat = {};
        const visited = new Set<number>();

        for (let i = 0; i < n; i++) {
            adjMat[i] = [];
        }

        for (const [from, to] of edges) {
            adjMat[from].push(to);
            adjMat[to].push(from);
        }

        function dfs(node: number) {
            if (visited.has(node)) return;

            visited.add(node);

            const list = adjMat[node];

            if (list.length > 0) {
                for (const edge of list) {
                    dfs(edge);
                }
            }
        }

        for (const key of Object.keys(adjMat)) {
            if (!visited.has(Number(key))) {
                res.push(key);
                dfs(Number(key));
            }
        }

        return res.length;
    }
}
