// transformNode.js - New node using BaseNode abstraction

import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
    const config = {
        title: 'Transform',
        icon: '⚙️',
        inputs: [
            { id: 'input', label: 'Data' }
        ],
        outputs: [
            { id: 'output', label: 'Transformed' }
        ],
        fields: [
            {
                name: 'operation',
                type: 'select',
                label: 'Operation',
                defaultValue: 'uppercase',
                options: [
                    { value: 'uppercase', label: 'Uppercase' },
                    { value: 'lowercase', label: 'Lowercase' },
                    { value: 'trim', label: 'Trim' },
                    { value: 'reverse', label: 'Reverse' }
                ]
            }
        ],
        style: {
            width: 200,
            minHeight: 90,
            backgroundColor: '#2D3748',
            border: '2px solid #F6AD55'
        }
    };

    return <BaseNode id={id} data={data} config={config} />;
};
