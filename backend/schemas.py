from pydantic import BaseModel
from typing import List, Dict, Any

class Node(BaseModel):
    """
    Represents a node in the pipeline.
    """
    id: str
    type: str
    data: Dict[str, Any]

class Edge(BaseModel):
    """
    Represents an edge in the pipeline.
    """
    id: str
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None

class PipelineData(BaseModel):
    """
    Represents the entire pipeline data with nodes and edges.
    """
    nodes: List[Node]
    edges: List[Edge]

class PipelineResponse(BaseModel):
    """
    Represents the response from the pipeline analysis.
    """
    num_nodes: int
    num_edges: int
    is_dag: bool

class ErrorResponse(BaseModel):
    """
    Represents an error response.
    """
    error: str
    message: str