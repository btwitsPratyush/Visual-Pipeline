// outputNode.js - Refactored using BaseNode

import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const config = {
    title: 'Output',
    icon: '📤',
    inputs: [
      { id: 'value', label: 'Input' }
    ],
    fields: [
      {
        name: 'outputName',
        type: 'text',
        label: 'Name',
        defaultValue: id.replace('customOutput-', 'output_'),
        placeholder: 'Enter output name'
      },
      {
        name: 'outputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'Image', label: 'Image' }
        ]
      }
    ],
    style: {
      width: 220,
      minHeight: 100,
      backgroundColor: '#2D3748',
      border: '2px solid #ED8936'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
