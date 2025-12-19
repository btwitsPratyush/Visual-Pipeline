# Visual Pipeline Builder

A powerful drag-and-drop visual programming interface for creating AI/ML workflows and data pipelines.

## Features

### Part 1: Node Abstraction
- **BaseNode Component**: Reusable abstraction for all node types
- **9 Node Types**: Input, Output, LLM, Text, API Call, Transform, Filter, Delay, and Note nodes
- **Configuration-Based**: Easy to create new nodes by passing different configurations
- **Flexible Architecture**: Supports various field types (text, select, textarea, number)

### Part 2: Professional Styling
- **Dark Theme**: Modern, professional UI with gradient backgrounds
- **Smooth Animations**: Hover effects and transitions throughout
- **Consistent Design**: Unified color scheme across all components
- **Enhanced ReactFlow**: Customized controls, minimap, and node styling

### Part 3: Text Node Logic
- **Auto-Resize**: Text node automatically grows with content
- **Dynamic Handles**: Variables in `{{variableName}}` format automatically create input handles
- **Smart Variable Detection**: Regex-based extraction of valid JavaScript variable names
- **Visual Feedback**: Displays detected variables below the text area

### Part 4: Backend Integration
- **Full-Stack Communication**: Frontend sends pipeline data to FastAPI backend
- **DAG Validation**: DFS-based cycle detection algorithm
- **User-Friendly Alerts**: Clear, formatted result display
- **Error Handling**: Graceful error messages and fallbacks

## Tech Stack

**Frontend:**
- React 18.2
- ReactFlow 11.8.3
- Zustand (State Management)

**Backend:**
- Python 3.x
- FastAPI
- Pydantic

## Installation

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on `http://localhost:3000`

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend will run on `http://localhost:8000`

## Usage

1. **Drag nodes** from the toolbar onto the canvas
2. **Connect nodes** by dragging from output handles to input handles
3. **Configure nodes** by editing their fields
4. **Create variables** in Text nodes using `{{variableName}}` syntax
5. **Submit pipeline** to validate and analyze your workflow

## Architecture

### Node Abstraction

All nodes use the `BaseNode` component which accepts:
- `title`: Display name
- `icon`: Icon
- `inputs`: Array of input handle configurations
- `outputs`: Array of output handle configurations  
- `fields`: Array of editable field configurations
- `style`: Custom styling options

### Example Node Creation

```javascript
const config = {
  title: 'My Custom Node',
  icon: 'gear',
  inputs: [{ id: 'input', label: 'Input' }],
  outputs: [{ id: 'output', label: 'Output' }],
  fields: [
    {
      name: 'setting',
      type: 'select',
      label: 'Setting',
      defaultValue: 'option1',
      options: [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' }
      ]
    }
  ]
};
```

## Pipeline Analysis

When you submit a pipeline, the backend analyzes:
- **Number of Nodes**: Total node count
- **Number of Edges**: Total connection count
- **DAG Validation**: Whether the pipeline is a valid Directed Acyclic Graph (no cycles)

## Node Types

1. **Input** - Pipeline input with name and type selection
2. **Output** - Pipeline output with name and type selection
3. **LLM** - Large Language Model with model selection
4. **Text** - Text with dynamic variable handles
5. **API Call** - HTTP API integration
6. **Transform** - Data transformation operations
7. **Filter** - Conditional filtering with multiple outputs
8. **Delay** - Time delay node
9. **Note** - Annotation node (no handles)

## Development

### Adding a New Node

1. Import `BaseNode` from `./nodes/BaseNode`
2. Create configuration object
3. Return `<BaseNode id={id} data={data} config={config} />`
4. Register in `ui.js` nodeTypes
5. Add to toolbar in `toolbar.js`

## Assignment Requirements

This project was created as a technical assessment for VectorShift with the following completed parts:

- **Part 1**: Node Abstraction - Created reusable BaseNode with 5 new nodes
- **Part 2**: Styling - Professional dark theme with animations
- **Part 3**: Text Node Logic - Auto-resize + dynamic variable handles  
- **Part 4**: Backend Integration - Full pipeline analysis with DAG validation

## Author

Created by Pratyush Kumar for VectorShift Technical Assessment

---

**Note**: This is a technical assessment project showcasing React, ReactFlow, and FastAPI integration skills.
