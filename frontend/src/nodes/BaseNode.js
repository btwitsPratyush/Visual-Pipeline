// BaseNode.js - Reusable abstraction for all node types

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, data, config }) => {
  const {
    title,
    inputs = [],
    outputs = [],
    fields = [],
    style = {},
    icon = null
  } = config;

  // Local state for all fields
  const [fieldValues, setFieldValues] = useState(() => {
    const initialValues = {};
    fields.forEach(field => {
      initialValues[field.name] = data?.[field.name] || field.defaultValue || '';
    });
    return initialValues;
  });

  // Handle field changes
  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  return (
    <div
      style={{
        width: style.width || 200,
        height: style.height || 'auto',
        minHeight: style.minHeight || 80,
        border: style.border || '2px solid #4A5568',
        borderRadius: style.borderRadius || '8px',
        backgroundColor: style.backgroundColor || '#2D3748',
        padding: style.padding || '10px',
        color: style.color || '#fff',
        ...style
      }}
    >
      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={input.position || Position.Left}
          id={`${id}-${input.id}`}
          style={{
            top: input.top || `${((index + 1) * 100) / (inputs.length + 1)}%`,
            ...input.style
          }}
          title={input.label}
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
        {icon && <span>{icon}</span>}
        <span>{title}</span>
      </div>

      {/* Dynamic Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {fields.map((field) => (
          <div key={field.name}>
            {field.type === 'text' && (
              <label style={{ fontSize: '12px', display: 'block' }}>
                {field.label}:
                <input
                  type="text"
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  style={{
                    width: '100%',
                    marginTop: '4px',
                    padding: '4px',
                    borderRadius: '4px',
                    border: '1px solid #4A5568',
                    backgroundColor: '#1A202C',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                  placeholder={field.placeholder}
                />
              </label>
            )}

            {field.type === 'select' && (
              <label style={{ fontSize: '12px', display: 'block' }}>
                {field.label}:
                <select
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  style={{
                    width: '100%',
                    marginTop: '4px',
                    padding: '4px',
                    borderRadius: '4px',
                    border: '1px solid #4A5568',
                    backgroundColor: '#1A202C',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                >
                  {field.options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </label>
            )}

            {field.type === 'textarea' && (
              <label style={{ fontSize: '12px', display: 'block' }}>
                {field.label}:
                <textarea
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  rows={field.rows || 3}
                  style={{
                    width: '100%',
                    marginTop: '4px',
                    padding: '4px',
                    borderRadius: '4px',
                    border: '1px solid #4A5568',
                    backgroundColor: '#1A202C',
                    color: '#fff',
                    fontSize: '12px',
                    resize: 'vertical'
                  }}
                  placeholder={field.placeholder}
                />
              </label>
            )}

            {field.type === 'number' && (
              <label style={{ fontSize: '12px', display: 'block' }}>
                {field.label}:
                <input
                  type="number"
                  value={fieldValues[field.name]}
                  onChange={(e) => handleFieldChange(field.name, e.target.value)}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  style={{
                    width: '100%',
                    marginTop: '4px',
                    padding: '4px',
                    borderRadius: '4px',
                    border: '1px solid #4A5568',
                    backgroundColor: '#1A202C',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                  placeholder={field.placeholder}
                />
              </label>
            )}
          </div>
        ))}
      </div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={output.position || Position.Right}
          id={`${id}-${output.id}`}
          style={{
            top: output.top || `${((index + 1) * 100) / (outputs.length + 1)}%`,
            ...output.style
          }}
          title={output.label}
        />
      ))}
    </div>
  );
};
