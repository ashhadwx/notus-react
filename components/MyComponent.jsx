import React from 'react';

/**
 * MyComponent - Displays task information when not in edit mode
 * This is a placeholder component - replace with your actual implementation
 */
const MyComponent = ({ group, editedId }) => {
  return (
    <div className="task-display">
      {group.task && group.task.length > 20 && (
        <span className="tooltip-tracker">
          {group.task}
        </span>
      )}
      <span className="task-name" style={{ textOverflow: "ellipsis" }}>
        {group.task || "No task name"}
      </span>
    </div>
  );
};

export default MyComponent;