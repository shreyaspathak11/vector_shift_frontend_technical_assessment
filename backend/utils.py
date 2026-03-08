from collections import deque
from typing import List, Dict
from schemas import Node, Edge

class PipelineGraph:
    """
    Class for pipeline graph.
    """
    def __init__(self, nodes: List[Node], edges: List[Edge]):
        self.nodes = nodes
        self.edges = edges
        self.adj = self._build_adjacency_list()

    def _build_adjacency_list(self) -> Dict[str, List[str]]:
        """
        Constructs an adjacency list representation of the graph.
        """
        adj = {node.id: [] for node in self.nodes}
        for edge in self.edges:
            if edge.source in adj:
                adj[edge.source].append(edge.target)
        return adj

    def is_dag(self) -> bool:
        """
        Checks if the pipeline graph is a Directed Acyclic Graph (DAG) 
        using Kahn's Algorithm (BFS-based Topological Sort).
        """
        # 1. Calculate in-degrees for all nodes
        in_degree = {node.id: 0 for node in self.nodes}
        for u in self.adj:
            for v in self.adj[u]:
                if v in in_degree:
                    in_degree[v] += 1

        # 2. Add all nodes with in-degree 0 to a queue
        queue = deque([node_id for node_id, degree in in_degree.items() if degree == 0])

        count = 0
        # 3. Process the queue
        while queue:
            u = queue.popleft()
            count += 1

            # For each neighbor v of u, reduce its in-degree
            for v in self.adj.get(u, []):
                if v in in_degree:
                    in_degree[v] -= 1
                    # If in-degree becomes 0, add to queue
                    if in_degree[v] == 0:
                        queue.append(v)

        # 4. If count matches total nodes, it's a DAG (no cycles)
        return count == len(self.nodes)
