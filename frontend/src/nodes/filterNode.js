// filterNode.js - New node using BaseNode abstraction

import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
    const config = {
        title: 'Filter',
        icon: '🔍',
        inputs: [
            { id: 'data', label: 'Data' },
            { id: 'condition', label: 'Condition', top: '66%' }
        ],
        outputs: [
            { id: 'passed', label: 'Passed' },
            { id: 'failed', label: 'Failed', top: '66%' }
        ],
        fields: [
            {
                name: 'operator',
                type: 'select',
                label: 'Operator',
                defaultValue: 'equals',
                options: [
                    { value: 'equals', label: 'Equals' },
                    { value: 'contains', label: 'Contains' },
                    { value: 'greater', label: 'Greater Than' },
                    { value: 'less', label: 'Less Than' }
                ]
            }
        ],
        style: {
            width: 200,
            minHeight: 100,
            backgroundColor: '#2D3748',
            border: '2px solid #FC8181'
        }
    };

    return <BaseNode id={id} data={data} config={config} />;
};
