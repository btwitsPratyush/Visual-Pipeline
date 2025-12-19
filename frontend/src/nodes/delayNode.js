// delayNode.js - New node using BaseNode abstraction

import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
    const config = {
        title: 'Delay',
        icon: '⏱️',
        inputs: [
            { id: 'input', label: 'Input' }
        ],
        outputs: [
            { id: 'output', label: 'Output' }
        ],
        fields: [
            {
                name: 'duration',
                type: 'number',
                label: 'Duration (seconds)',
                defaultValue: 1,
                min: 0,
                max: 3600,
                step: 0.5,
                placeholder: '1'
            }
        ],
        style: {
            width: 200,
            minHeight: 90,
            backgroundColor: '#2D3748',
            border: '2px solid #68D391'
        }
    };

    return <BaseNode id={id} data={data} config={config} />;
};
