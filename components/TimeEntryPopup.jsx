import React from 'react';

/**
 * TimeEntryPopup - Modal popup for time entry interactions
 * This is a placeholder component - replace with your actual implementation
 */
const TimeEntryPopup = ({ onClose }) => {
  return (
    <div className="time-entry-popup">
      <div className="popup-overlay" onClick={onClose}>
        <div className="popup-content" onClick={(e) => e.stopPropagation()}>
          <div className="popup-header">
            <h3>Time Entry</h3>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>
          <div className="popup-body">
            <p>Time entry is locked or unavailable for editing.</p>
          </div>
          <div className="popup-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeEntryPopup;