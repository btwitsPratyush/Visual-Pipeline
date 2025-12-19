// textNode.js - Enhanced with dynamic handles and auto-resize (Part 3)

import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Extract variables from text ({{variable_name}} pattern)
  useEffect(() => {
    // Regex to find {{variable}} patterns with valid JS variable names
    const variableRegex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(variableRegex)];
    const extractedVars = [...new Set(matches.map(match => match[1]))]; // Remove duplicates
    setVariables(extractedVars);

    // Update store with text and variables
    updateNodeField(id, 'text', currText);
    updateNodeField(id, 'variables', extractedVars);
  }, [currText, id, updateNodeField]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Calculate node dimensions based on content
  const minWidth = 200;
  const minHeight = 100;
  const nodeWidth = Math.max(minWidth, Math.min(400, currText.length * 2));
  const nodeHeight = Math.max(minHeight, textareaRef.current?.scrollHeight + 60 || minHeight);

  return (
    <div
      style={{
        width: nodeWidth,
        minHeight: nodeHeight,
        border: '2px solid #805AD5',
        borderRadius: '8px',
        backgroundColor: '#2D3748',
        padding: '10px',
        color: '#fff'
      }}
    >
      {/* Dynamic Input Handles for Variables */}
      {variables.map((varName, index) => (
        <Handle
          key={`var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            top: `${((index + 1) * 100) / (variables.length + 1)}%`,
            background: '#805AD5'
          }}
          title={varName}
        />
      ))}

      {/* Node Header */}
      <div style={{
        fontWeight: 'bold',
        marginBottom: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px'
      }}>
        <span>📝</span>
        <span>Text</span>
      </div>

      {/* Auto-resizing Textarea */}
      <div>
        <label style={{ fontSize: '12px', display: 'block' }}>
          Text:
          <textarea
            ref={textareaRef}
            value={currText}
            onChange={handleTextChange}
            style={{
              width: '100%',
              marginTop: '4px',
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid #4A5568',
              backgroundColor: '#1A202C',
              color: '#fff',
              fontSize: '12px',
              resize: 'none',
              overflow: 'hidden',
              minHeight: '60px',
              fontFamily: 'monospace'
            }}
            placeholder="Enter text with {{variables}}"
          />
        </label>
        {variables.length > 0 && (
          <div style={{ fontSize: '10px', marginTop: '4px', color: '#A0AEC0' }}>
            Variables: {variables.join(', ')}
          </div>
        )}
      </div>

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ background: '#805AD5' }}
        title="Output"
      />
    </div>
  );
};
