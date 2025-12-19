// llmNode.js - Refactored using BaseNode

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const config = {
    title: 'LLM',
    icon: '🤖',
    inputs: [
      { id: 'system', label: 'System', top: '33%' },
      { id: 'prompt', label: 'Prompt', top: '67%' }
    ],
    outputs: [
      { id: 'response', label: 'Response' }
    ],
    fields: [
      {
        name: 'model',
        type: 'select',
        label: 'Model',
        defaultValue: 'gpt-3.5-turbo',
        options: [
          { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
          { value: 'gpt-4', label: 'GPT-4' },
          { value: 'claude-3', label: 'Claude 3' }
        ]
      }
    ],
    style: {
      width: 220,
      minHeight: 100,
      backgroundColor: '#2D3748',
      border: '2px solid #48BB78'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
