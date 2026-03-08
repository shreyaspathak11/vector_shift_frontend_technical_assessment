from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware

from utils import PipelineGraph
from schemas import PipelineData, PipelineResponse, ErrorResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post('/pipelines/parse', response_model=PipelineResponse | ErrorResponse)
def parse_pipeline(pipeline: str = Form(...)):
    """
    Parses the pipeline data sent as a JSON string within a Form field.
    Returns the number of nodes, number of edges, and whether the graph is a DAG.
    """
    try:
        pipeline_data = PipelineData.model_validate_json(pipeline)
        
        graph = PipelineGraph(pipeline_data.nodes, pipeline_data.edges)

        return PipelineResponse(
            num_nodes=len(pipeline_data.nodes),
            num_edges=len(pipeline_data.edges),
            is_dag=graph.is_dag()
        )
    except Exception as e:
        return ErrorResponse(
            error=str(e),
            message="Invalid pipeline data"
        )
