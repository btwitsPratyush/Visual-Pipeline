// draggableNode.js - Enhanced styling (Part 2)

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.target.style.transform = 'scale(1.05)';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  const onDragEnd = (event) => {
    event.target.style.cursor = 'grab';
    event.target.style.transform = 'scale(1)';
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={onDragEnd}
      onMouseEnter={(e) => {
        e.target.style.transform = 'translateY(-2px)';
        e.target.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.3)';
      }}
      onMouseLeave={(e) => {
        if (e.target.style.cursor !== 'grabbing') {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.2)';
        }
      }}
      style={{
        cursor: 'grab',
        minWidth: '100px',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        borderRadius: '8px',
        backgroundColor: '#1C2536',
        justifyContent: 'center',
        flexDirection: 'column',
        border: '2px solid #4A5568',
        transition: 'all 0.2s ease',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
        userSelect: 'none'
      }}
      draggable
    >
      <span style={{
        color: '#fff',
        fontSize: '14px',
        fontWeight: '500'
      }}>
        {label}
      </span>
    </div>
  );
};