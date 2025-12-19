// apiNode.js - New node using BaseNode abstraction

import { BaseNode } from './BaseNode';

export const APINode = ({ id, data }) => {
    const config = {
        title: 'API Call',
        icon: '🌐',
        inputs: [
            { id: 'url', label: 'URL' },
            { id: 'body', label: 'Body', top: '66%' }
        ],
        outputs: [
            { id: 'response', label: 'Response' }
        ],
        fields: [
            {
                name: 'method',
                type: 'select',
                label: 'Method',
                defaultValue: 'GET',
                options: [
                    { value: 'GET', label: 'GET' },
                    { value: 'POST', label: 'POST' },
                    { value: 'PUT', label: 'PUT' },
                    { value: 'DELETE', label: 'DELETE' }
                ]
            },
            {
                name: 'endpoint',
                type: 'text',
                label: 'Endpoint',
                defaultValue: '',
                placeholder: 'https://api.example.com'
            }
        ],
        style: {
            width: 220,
            minHeight: 120,
            backgroundColor: '#2D3748',
            border: '2px solid #9F7AEA'
        }
    };

    return <BaseNode id={id} data={data} config={config} />;
};
