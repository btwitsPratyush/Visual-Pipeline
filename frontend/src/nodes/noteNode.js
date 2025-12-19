// noteNode.js - New node using BaseNode abstraction

import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
    const config = {
        title: 'Note',
        icon: '📝',
        inputs: [],
        outputs: [],
        fields: [
            {
                name: 'content',
                type: 'textarea',
                label: 'Content',
                defaultValue: 'Add your notes here...',
                rows: 4,
                placeholder: 'Type your notes...'
            }
        ],
        style: {
            width: 240,
            minHeight: 140,
            backgroundColor: '#2D3748',
            border: '2px solid #FBD38D'
        }
    };

    return <BaseNode id={id} data={data} config={config} />;
};
