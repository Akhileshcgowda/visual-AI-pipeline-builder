from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import deque

app = FastAPI()

# Add CORS middleware to allow cross-origin requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for local development flexibility
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(data: PipelineData):
    nodes = data.nodes
    edges = data.edges
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    
    # Extract unique node IDs from the request
    node_ids = {node['id'] for node in nodes}
    
    # Initialize graphs structures for cycle detection
    adj = {node_id: [] for node_id in node_ids}
    in_degree = {node_id: 0 for node_id in node_ids}
    
    # Build adjacency list and compute in-degrees
    for edge in edges:
        u = edge.get('source')
        v = edge.get('target')
        
        # Only process edges connecting existing nodes in the pipeline
        if u in node_ids and v in node_ids:
            adj[u].append(v)
            in_degree[v] += 1
            
    # Find all nodes with in-degree 0 (no dependencies)
    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    visited_count = 0
    
    # Process nodes topologically
    while queue:
        u = queue.popleft()
        visited_count += 1
        
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)
                
    # If the number of visited nodes equals total nodes, it is a DAG (no cycles)
    is_dag = (visited_count == num_nodes)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag
    }
