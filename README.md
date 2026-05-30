# Visual AI Pipeline Builder

An interactive, user-friendly flow-based builder for designing and testing AI and data processing pipelines. Users can drag and drop custom nodes, customize properties, connect them, and run pipeline graph execution analysis (with cycle/DAG validation).

---

## 🚀 Key Features

*   **9 Custom Nodes**: Support for a variety of tasks:
    *   `Input` / `Output`: Define pipeline boundaries.
    *   `File Reader`: Integrate file inputs.
    *   `LLM`: Set up language model prompting.
    *   `Text`: Create text payloads. Parses and creates dynamic input ports for matching `{{variable}}` templates in real time.
    *   `Prompt Template`: Design prompts.
    *   `API Request`: Integrate webhooks and standard HTTP operations.
    *   `Database`: Connect storage inputs/outputs.
    *   `Sticky Note`: Add workflow annotations and labels.
*   **Dynamic Variable Mapping**: Editing a text node to include templates like `{{variable_name}}` automatically adds input sockets/handles to the node on the flow canvas.
*   **Properties Sidebar Panel**: Select any node to display a sidebar to customize parameters, rename labels, select options, and inspect node state.
*   **DAG & Pipeline Validation**: Submit the flow structure directly to the backend to check if the design forms a Directed Acyclic Graph (DAG) using topological sorting, and view node/edge stats instantly.

---

## 🛠️ Tech Stack

*   **Frontend**: React (v18), ReactFlow (v11), Zustand (state management), Vanilla CSS.
*   **Backend**: FastAPI, Python (v3), Uvicorn.

---

## 💻 Getting Started

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16+ recommended)
*   [Python 3.8+](https://www.python.org/)

---

### 1. Setup & Run the Backend
The FastAPI backend parses the graph structure and runs a topological sort algorithm to validate if the graph contains any cycles (and thus determines if it is a DAG).

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install required packages:
   ```bash
   pip install fastapi uvicorn pydantic
   ```
3. Run the development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   *The backend API will run on `http://localhost:8000`.*

---

### 2. Setup & Run the Frontend
The React application contains the canvas and node interface.

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependency packages:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm start
   ```
   *The client app will launch automatically in your browser at `http://localhost:3000`.*

---

## 📊 Pipeline Validation API

The frontend sends the list of nodes and edges to:
*   **POST** `/pipelines/parse`

#### Request Payload
```json
{
  "nodes": [
    { "id": "node_1", "type": "customInput" },
    { "id": "node_2", "type": "llm" }
  ],
  "edges": [
    { "source": "node_1", "target": "node_2" }
  ]
}
```

#### Response Payload
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

---

## 📁 Repository Structure
```
Akhilesh_C Gowda_technical_assessment/
├── backend/
│   ├── main.py              # FastAPI server & cycle detection
│   └── __pycache__/
├── frontend/
│   ├── public/              # Public assets and favicon
│   ├── src/                 # React components and styles
│   │   ├── nodes/           # Custom ReactFlow nodes (BaseNode, LLM, Text, etc.)
│   │   ├── App.js           # Main App layout
│   │   ├── store.js         # Zustand store for node/edge states
│   │   ├── ui.js            # ReactFlow canvas mounting & Dnd setup
│   │   └── ...              # Sidebar, submit flow, toolbars
│   ├── package.json
│   └── README.md            # React boilerplate README
├── .gitignore               # Root git ignore
└── README.md                # Root project documentation (this file)
```
