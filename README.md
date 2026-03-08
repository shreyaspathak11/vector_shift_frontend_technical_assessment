# VectorShift - Frontend Technical Assessment

A sophisticated, node-based pipeline builder built with **React**, **React Flow**, and **FastAPI**. This project allows users to create, connect, and analyze complex workflows through an intuitive drag-and-drop interface.

## Quick Start

### Prerequisites

- **Node.js** (v16.x or higher)
- **Python** (v3.9 or higher)

### 1. Backend Setup (FastAPI)

The backend handles pipeline parsing and graph analysis.

```powershell
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

_Backend runs at [http://localhost:8000](http://localhost:8000)_

### 2. Frontend Setup (React)

The frontend provides the node-based UI.

```powershell
cd frontend
npm install
npm start
```

_Frontend runs at [http://localhost:3000](http://localhost:3000)_

---

## Features & Requirements Coverage

### Part 1: Node Abstraction & Expansion

- **BaseNode Abstraction**: A unified `BaseNode` component handles the common layout, headers, handles, and basic interactions (delete, minimize/maximize) for all nodes.
- **5+ New Nodes**: Beyond the basic Input, Output, LLM, and Text nodes, I've added:
  - **Code Node**: For implementing custom JavaScript logic within the pipeline.
  - **Filter Node**: For data transformation and conditional filtering.
  - **Request Node**: For making external API calls.
  - **Sort Node**: For ordering data flows.
  - **Note Node**: For documentation within the canvas.

### Part 2: Premium Styling & UX

- **Modern UI**: Implemented a sleek, professional design using glassmorphism, smooth CSS transitions, and a refined color palette.
- **Micro-interactions**: Subtle hover effects, node deletion confirmation, and minimization logic for better workspace management.
- **Dynamic Icons**: Integrated `lucide-react` for high-quality, scalable iconography.

### Part 3: Advanced Text Node Logic

- **Adaptive Resize**: The `TextNode` height dynamically adjusts based on the content entered.
- **Variable Injection**: Typing `{{` triggers a suggestion dropdown of available nodes. Selecting a node automatically creates a corresponding handle on the left and establishes a visual connection.

### Part 4: Backend Integration & Graph Analysis

- **Pipeline Parsing**: Integrated the frontend `SubmitButton` with the FastAPI backend.
- **DAG Detection**: The backend implements Kahn's Algorithm to check if the constructed pipeline is a Directed Acyclic Graph (DAG).
- **Result Display**: Responses are displayed through a custom notification system (replacing standard browser alerts) showing node count, edge count, and DAG status.

---

## Tech Stack

- **Frontend**: React, React Flow, Zustand (State Management), Lucide React (Icons).
- **Backend**: Python, FastAPI, Pydantic.
- **Styling**: Vanilla CSS with modern flexbox/grid layouts and glassmorphism.

---

## Project Structure

```text
.
├── backend/            # FastAPI server and graph logic
│   ├── main.py        # Entry point and API routes
│   ├── utils.py       # Graph analysis (DAG check)
│   └── schemas.py     # Pydantic models
├── frontend/           # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── nodes/  # Abstraction and node implementations
│   │   │   ├── pipeline/ # Canvas and Toolbar
│   │   │   └── ui/     # Reusable UI components
│   │   └── store.js    # Global state management
└── ...
```

---

_This project was completed as part of the VectorShift Technical Assessment._
