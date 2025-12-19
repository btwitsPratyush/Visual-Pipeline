// inputNode.js - Refactored using BaseNode

import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const config = {
    title: 'Input',
    icon: '📥',
    outputs: [
      { id: 'value', label: 'Output' }
    ],
    fields: [
      {
        name: 'inputName',
        type: 'text',
        label: 'Name',
        defaultValue: id.replace('customInput-', 'input_'),
        placeholder: 'Enter input name'
      },
      {
        name: 'inputType',
        type: 'select',
        label: 'Type',
        defaultValue: 'Text',
        options: [
          { value: 'Text', label: 'Text' },
          { value: 'File', label: 'File' }
        ]
      }
    ],
    style: {
      width: 220,
      minHeight: 100,
      backgroundColor: '#2D3748',
      border: '2px solid #4299E1'
    }
  };

  return <BaseNode id={id} data={data} config={config} />;
};
