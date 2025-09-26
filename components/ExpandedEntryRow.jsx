import React from 'react';
import { Col } from 'rsuite';

const ExpandedEntryRow = ({ 
  row, 
  index, 
  group,
  editedId,
  taskNameEdit,
  setTaskNameEdit,
  MyComponent,
  // All other props passed from parent
  ...props 
}) => {
  return (
    <div
      className={`merge-tracker merge-tracker-iner ${row._id === editedId ? "editer" : ""}`}
      style={{
        backgroundColor: row._id === editedId ? "#f0f7f9" : "#fff",
        padding: row._id === editedId ? "10px" : "",
      }}
      onClick={() => { }}
    >
      <div className="overview-sec-timer-inner">
        <div className="project-name">
          <div className="count-merge" style={{ cursor: "pointer" }}>
            <span></span>
          </div>
          <Col
            className={
              props.getLockHours(
                props.moment(row.endTime).tz(props.global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"),
                props.global.config.getTimeZone(),
                "YYYY-MM-DD HH:mm:ss"
              ) === true
                ? "cursor"
                : "cursor"
            }
            onClick={() => {
              props.setClickId(row._id);
              if (
                props.getLockHours(
                  props.moment(row.endTime)
                    .tz(props.global.config.getTimeZone())
                    .format("YYYY-MM-DD HH:mm:ss"),
                  props.global.config.getTimeZone(),
                  "YYYY-MM-DD HH:mm:ss"
                ) === true
              ) {
                props.setClickId(row._id);
                props.setEditedId(row._id);
                props.setProjectEditDropdownOpen(false);
                props.setTagEditDropdownOpen(false);
                props.setTaskNameEdit(row.task);
                props.setProjectIdEdit(row.project._id);
                props.setProjectNameEdit(row.project.project_name);
                if (row.sprint) {
                  props.setSprintNameEdit(row.sprint.sprint_name);
                  props.setSprintIdEdit(row.sprint._id);
                } else {
                  props.setSprintIdEdit("");
                  props.setSprintNameEdit("");
                }

                props.setDateEdit(
                  props.zoneConverter(
                    row.date,
                    props.global.config.getTimeZone(),
                    "YYYY-MM-DD HH:mm:ss"
                  )
                );
                props.setTagIdEdit(row.tag && row.tag._id);
                props.setStartTimeEdit(props.TimestampConverter(row.startTime));
                props.setEndTimeEdit(props.TimestampConverter(row.endTime));
                props.setStartTimeTemp(props.TimestampConverter(row.startTime));
                props.setEndTimeTemp(props.TimestampConverter(row.endTime));
                props.setStartTimeEdit24(props.convertTo24HourFormatback(props.TimestampConverter(row.startTime)));
                props.setEndTimeEdit24(props.convertTo24HourFormatback(props.TimestampConverter(row.endTime)));
                props.setClientEdit(row.client);
                props.setClientIdEdit(row.clientId);
                props.setBillableEdit(row.billable);
                props.setUFormatedTime(
                  `${props.formatTime(
                    Math.floor(row.duration / 3600)
                  )}:${props.formatTime(
                    Math.floor(parseInt((row.duration % 3600) / 60))
                  )}:${props.formatTime(
                    Math.floor(row.duration % 60)
                  )}`
                );
                props.setUDuration(row.duration);
                props.setUStartTimeError(false);
                props.setUEndTimeError(false);
                props.setUFormatedTimeError(false);
              } else {
                props.handleOpenPopup();
                props.setClickId(row._id);
              }
            }}
          >
            {row._id === editedId && (
              <input
                type="text"
                name="task"
                value={taskNameEdit}
                onChange={(e) =>
                  setTaskNameEdit(e.target.value)
                }
                onClick={(e) => props.setClickId(row._id)}
                placeholder="Regular Input"
                className={row._id === editedId ? "input-edit-project" : "input-bg input-edit-project"}
                style={{ textOverflow: "ellipsis" }}
                autoComplete="off"
              />
            )}

            {row._id !== editedId && (
              <>
                <MyComponent
                  group={row}
                  editedId={editedId}
                />
              </>
            )}
          </Col>
        </div>

        {/* Project Section for Expanded Row */}
        <ExpandedRowProjectSection 
          row={row}
          editedId={editedId}
          {...props}
        />

        {/* Mobile Options Dropdown for Expanded Row */}
        <ExpandedRowMobileOptions 
          row={row}
          group={group}
          {...props}
        />
      </div>

      <div className="outer-right-sec-overview">
        <div className="overview-sec-timer-inner-right">
          
          {/* Mobile Project Section for Expanded Row */}
          <ExpandedRowMobileProject 
            row={row}
            editedId={editedId}
            {...props}
          />

          {/* Tag and Timer Section for Expanded Row */}
          <div className="tag-section-overview-outer">
            <ExpandedRowTagSection 
              row={row}
              editedId={editedId}
              {...props}
            />
            
            <ExpandedRowBillableSection 
              row={row}
              editedId={editedId}
              {...props}
            />
            
            <ExpandedRowTimeSection 
              row={row}
              editedId={editedId}
              {...props}
            />
            
            <ExpandedRowDurationSection 
              row={row}
              group={group}
              editedId={editedId}
              {...props}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-components for expanded row sections
const ExpandedRowProjectSection = ({ row, editedId, ...props }) => {
  return (
    <div
      className="project-sprint-outer col 111"
      ref={props.projectEditDropdownRef}
    >
      {row._id === editedId && (
        <>
          <Col
            className="cursor"
            onClick={() => {
              if (
                props.getLockHours(
                  props.moment(row.endTime)
                    .tz(props.global.config.getTimeZone())
                    .format("YYYY-MM-DD HH:mm:ss"),
                  props.global.config.getTimeZone(),
                  "YYYY-MM-DD HH:mm:ss"
                ) === true
              ) {
                props.setProjectEditDropdownOpen(!props.projectEditDropdownOpen);
                props.setProjectStatusFilter("Active");
                props.setFilter("");
                props.setSelectedClients(new Set());
                props.setSelectedProject(null);
                props.setTagEditDropdownOpen(false);
              }
            }}
          >
            <span
              className={`tooltip-tracker ${props.currentTextCount(
                props.projectNameEdit,
                props.sprintNameEdit && props.sprintNameEdit,
                props.clientEdit && props.clientEdit
              ) < 21
                ? "small"
                : "large"
                }`}
            >
              {props.projectNameEdit && props.projectNameEdit}
              {`${props.sprintNameEdit ? ` - ${props.sprintNameEdit}` : ""}`}
              <input type="hidden" name="project" value={props.projectIdEdit} />
              <div className="project-name-tracker">
                {props.clientEdit}
              </div>
            </span>
            <div
              className={`project-tracker-inner ${props.currentTextCount(
                props.projectNameEdit,
                props.sprintNameEdit && props.sprintNameEdit,
                props.clientEdit && props.clientEdit
              ) < 21
                ? "small"
                : "large"
                }`}
              style={{
                display: "inline-block",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                height: "22px",
              }}
            >
              {props.projectNameEdit && props.projectNameEdit}
              {`${props.sprintNameEdit ? ` - ${props.sprintNameEdit}` : ""}`}
              <input
                type="hidden"
                name="project"
                value={props.projectIdEdit}
              />
              <div className="project-name-tracker">
                {props.clientEdit}
              </div>
            </div>
          </Col>
          {/* Render project dropdown similar to main component */}
          {props.projectEditDropdownOpen && (
            <div className="custom-dropdown new-active-inactive">
              {/* Similar structure as main ProjectDropdown component */}
              {/* ... rest of dropdown content ... */}
            </div>
          )}
        </>
      )}

      {row._id !== editedId && (
        <Col
          className={
            props.getLockHours(
              props.moment(row.endTime)
                .tz(props.global.config.getTimeZone())
                .format("YYYY-MM-DD HH:mm:ss"),
              props.global.config.getTimeZone(),
              "YYYY-MM-DD HH:mm:ss"
            ) === true
              ? "cursor"
              : "cursor"
          }
          onClick={() => {
            // Handle click for non-editing state
            if (
              props.getLockHours(
                props.moment(row.endTime)
                  .tz(props.global.config.getTimeZone())
                  .format("YYYY-MM-DD HH:mm:ss"),
                props.global.config.getTimeZone(),
                "YYYY-MM-DD HH:mm:ss"
              ) === true
            ) {
              // Set up editing state
              props.setEditedId(row._id);
              // ... rest of the setup
            } else {
              props.handleOpenPopup();
              props.setClickId(row._id);
            }
          }}
        >
          <span
            className={`tooltip-tracker ${props.currentTextCount(
              row.project.project_name,
              row.sprint &&
              row.sprint.sprint_name,
              row.client && row.client
            ) < 21
              ? "small"
              : "large"
              }`}
          >
            {row.project.project_name}{" "}
            {`${row.sprint ? ` - ${row.sprint.sprint_name}` : ""}`}
            <div className="project-name-tracker">
              {row.client}
            </div>
          </span>
          <span
            className={`project-tracker-inner ${props.currentTextCount(
              row.project.project_name,
              row.sprint &&
              row.sprint.sprint_name,
              row.client && row.client
            ) < 21
              ? "small"
              : "large"
              }`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              height: "22px",
            }}
          >
            {row.project.project_name}
            {`${row.sprint ? ` - ${row.sprint.sprint_name}` : ""}`}
            <div className="project-name-tracker">
              {row.client}
            </div>
          </span>
        </Col>
      )}
    </div>
  );
};

const ExpandedRowMobileOptions = ({ row, group, ...props }) => {
  return (
    <div
      className="custom-dropdown12"
      style={{ display: "none" }}
      ref={(el) => (props.activedropdownRefs.current[row._id] = el)}
    >
      <div
        className="dropdown-toggle1"
        onClick={() => {
          if (
            props.getLockHours(
              props.moment(row.endTime)
                .tz(props.global.config.getTimeZone())
                .format("YYYY-MM-DD HH:mm:ss"),
              props.global.config.getTimeZone(),
              "YYYY-MM-DD HH:mm:ss"
            ) === true
          ) {
            props.handleDropdownToggle(row._id);
          } else {
            props.setClickId(row._id);
          }
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="4"
          height="20"
          viewBox="0 0 4 20"
          fill="none"
        >
          <circle
            cx="2"
            cy="2"
            r="2"
            fill="#96A8BA"
          />
          <circle
            cx="2"
            cy="10"
            r="2"
            fill="#96A8BA"
          />
          <circle
            cx="2"
            cy="18"
            r="2"
            fill="#96A8BA"
          />
        </svg>
      </div>

      {props.activeDropdownId === row._id && (
        <ul className="dropdown-menu1">
          <li
            onClick={() => {
              if (!props.duplicateLoading) {
                props.duplicate(
                  row.task,
                  row.project._id,
                  row.tag._id,
                  row.client,
                  row.project.client_name,
                  row.date,
                  row.startTime,
                  row.endTime,
                  row.duration,
                  row.sprint ? row.sprint.sprint_name : null,
                  row.sprint ? row.sprint._id : null,
                  row._id,
                  row.billable
                );
              }
            }}
          >
            <span>
              {props.duplicateLoading ? (
                <div className="outter-load-table">
                  <props.ThreeDots
                    height="30"
                    width="40"
                    radius="9"
                    color="#6479f9"
                    ariaLabel="three-dots-loading"
                    wrapperStyle={{}}
                    wrapperClassName=""
                    visible={true}
                  />
                </div>
              ) : (
                "Duplicate"
              )}
            </span>
          </li>
          <li onClick={() => !props.isDeleteLoading && props.handleResetClick(row._id, group)}>
            {row._id === props.deleteId &&
              props.isDeleteLoading ? (
              <div className="outter-load-table">
                <props.ThreeDots
                  height="30"
                  width="40"
                  radius="9"
                  color="#6479f9"
                  ariaLabel="three-dots-loading"
                  wrapperStyle={{}}
                  wrapperClassName=""
                  visible={true}
                />
              </div>
            ) : (
              <span>Delete</span>
            )}
          </li>
        </ul>
      )}
      <div>
        {props.showPopup && props.clickId === row._id && (
          <props.TimeEntryPopup
            onClose={() => props.setShowPopup(false)}
          />
        )}
      </div>
    </div>
  );
};

const ExpandedRowMobileProject = ({ row, editedId, ...props }) => {
  // Similar structure to MobileProjectSection but for individual row
  return (
    <div
      className="project-sprint-outer col project-sprint-outer-mobile"
      style={{ display: "none" }}
      ref={props.projectEditDropdownRef}
    >
      {/* Mobile project dropdown content for expanded row */}
    </div>
  );
};

const ExpandedRowTagSection = ({ row, editedId, ...props }) => {
  const tagIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M13.9119 23C13.1542 23 12.4419 22.7048 11.9066 22.1695L1.83081 12.0945C1.17489 11.4386 0.881077 10.5022 1.04426 9.5892L1.99398 4.28519C2.20208 3.12282 3.12293 2.202 4.28535 1.99391L9.58953 1.04422C10.5067 0.881044 11.4395 1.1753 12.0949 1.83074L22.1712 11.9052C23.2763 13.0108 23.2763 14.8102 22.1712 15.9158L15.9172 22.1695C15.3819 22.7053 14.6696 23 13.9119 23ZM20.8749 13.2014L10.7992 3.12649C10.6094 2.93674 10.3532 2.83269 10.0896 2.83269C10.0309 2.83269 9.97181 2.83773 9.91314 2.84827L4.60895 3.79797C4.19826 3.87131 3.87282 4.19673 3.79902 4.60787L2.84929 9.91187C2.79154 10.2346 2.89559 10.5659 3.12706 10.7979L13.2028 20.8728C13.5814 21.2514 14.2415 21.2514 14.6201 20.8728L20.874 14.6191C21.265 14.2281 21.265 13.5919 20.874 13.201L20.8749 13.2014Z"
        fill="#96A8BA"
        stroke="white"
        strokeWidth="0.2"
      />
      <path
        d="M7.5 9C6.67157 9 6 8.32843 6 7.5C6 6.67157 6.67157 6 7.5 6C8.32843 6 9 6.67157 9 7.5C9 8.32843 8.32843 9 7.5 9Z"
        fill="#96A8BA"
        stroke="white"
        strokeWidth="0.2"
      />
    </svg>
  );

  return (
    <>
      {row._id === editedId && (
        <div className="tag-section">
          <p
            className={`cursor ${row.tag ? "tag-available" : "tag-not-available"}`}
            onClick={() => {
              props.setTagEditDropdownOpen(!props.tagEditDropdownOpen);
              props.setProjectEditDropdownOpen(false);
            }}
          >
            <span className="tooltip-tracker">
              {" "}
              {props.tagEdit ? (
                props.tagEdit
              ) : row.tag ? (
                row.tag.tag_name
              ) : (
                tagIcon
              )}
            </span>
            <span
              className="tag-edit-tag-name"
              style={{
                display: "inline-block",
                maxWidth: "180px",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {" "}
              {props.tagEdit ? (
                props.tagEdit
              ) : row.tag ? (
                row.tag.tag_name
              ) : (
                tagIcon
              )}
            </span>
          </p>
          {props.tagEditDropdownOpen && (
            <div className="custom-dropdown">
              <input
                type="text"
                className="search-bar"
                placeholder="Search..."
                value={
                  props.tagEdit ? props.tagEdit : props.tagEdit
                }
                onChange={props.handleTagInputChange}
                autoComplete="off"
              />
              <ul className="client-list">
                {props.filteredTagItems.map((row) => (
                  <li
                    className="cursor"
                    key={row._id}
                    onClick={(e) => {
                      props.setTagEdit(row.tag_name);
                      props.setTagIdEdit(row._id);
                      props.setTagEditDropdownOpen(
                        false
                      );
                    }}
                  >
                    {row.tag_name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
      {row._id !== editedId && (
        <div className="tag-section">
          <p
            className={`cursor ${row.tag ? "tag-available" : "tag-not-available"}`}
          >
            <span className="tooltip-tracker">
              {" "}
              {row.tag ? (
                row.tag.tag_name
              ) : (
                tagIcon
              )}
            </span>
            <span
              style={{
                display: "inline-block",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {" "}
              {row.tag ? (
                row.tag.tag_name
              ) : (
                tagIcon
              )}
            </span>
          </p>
        </div>
      )}
      <input type="hidden" name="tag" value={props.tagIdEdit} />
    </>
  );
};

const ExpandedRowBillableSection = ({ row, editedId, ...props }) => {
  const billableIcon = (
    <svg
      width="13"
      height="20"
      viewBox="0 0 13 20"
      fill="#405BFF"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.544 19.32V17.4C3.264 17.184 1.464 16.2 0.024 14.688L1.872 12.792C3.288 14.232 4.848 14.952 6.648 14.904C8.304 14.88 9.408 14.232 9.408 13.176C9.408 11.808 8.064 11.664 5.616 11.04C3.336 10.464 0.384 9.72 0.384 6.792C0.384 4.32 2.736 2.568 5.592 2.376V0.503999H7.248V2.424C9.024 2.64 10.776 3.408 12.192 4.848L10.368 6.744C8.952 5.448 7.704 4.8 6.072 4.8C4.32 4.8 3.168 5.424 3.168 6.48C3.168 7.656 4.464 8.064 6.936 8.592C9.24 9.12 12.384 9.768 12.384 12.888C12.384 15.6 10.08 17.184 7.2 17.4V19.32H5.544Z"
        fill="#96A8BA"
      />
    </svg>
  );

  const nonBillableIcon = (
    <svg
      width="13"
      height="20"
      viewBox="0 0 13 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.544 19.32V17.4C3.264 17.184 1.464 16.2 0.024 14.688L1.872 12.792C3.288 14.232 4.848 14.952 6.648 14.904C8.304 14.88 9.408 14.232 9.408 13.176C9.408 11.808 8.064 11.664 5.616 11.04C3.336 10.464 0.384 9.72 0.384 6.792C0.384 4.32 2.736 2.568 5.592 2.376V0.503999H7.248V2.424C9.024 2.64 10.776 3.408 12.192 4.848L10.368 6.744C8.952 5.448 7.704 4.8 6.072 4.8C4.32 4.8 3.168 5.424 3.168 6.48C3.168 7.656 4.464 8.064 6.936 8.592C9.24 9.12 12.384 9.768 12.384 12.888C12.384 15.6 10.08 17.184 7.2 17.4V19.32H5.544Z"
        fill="#96A8BA"
      />
    </svg>
  );

  const isBillable = editedId === row._id ? props.billableEdit === true : row.billable === true;

  return (
    <div className="billable-section">
      <div className={`billable-timing-sec ${isBillable ? 'billable-timing' : 'non-billable-timing'}`}>
        {isBillable ? billableIcon : nonBillableIcon}
      </div>
    </div>
  );
};

const ExpandedRowTimeSection = ({ row, editedId, ...props }) => {
  // Similar structure to TimeSection but for individual row
  return (
    <div
      className={`overview-sec-timer-date-time date-${row._id}`}
      style={{ position: "relative" }}
    >
      <Col>
        {/* Time and date editing logic similar to main TimeSection */}
      </Col>
    </div>
  );
};

const ExpandedRowDurationSection = ({ row, group, editedId, ...props }) => {
  // Similar structure to DurationSection but for individual row
  return (
    <div className="overview-time-edit">
      <Col>
        <div className="overview-time-edit-inner">
          {/* Duration editing logic similar to main DurationSection */}
          {row._id === editedId && (
            <>
              <div
                className="timer-sec-input"
                style={{ backgroundColor: props.uFormatedTimeError && "#fddada", }}
              >
                <input
                  className={row._id === editedId ? "edit-time" : "edit-time"}
                  name="time"
                  value={props.uFormatedTime}
                  onChange={(e) => {
                    props.timeShowEdit(e.target.value);
                  }}
                  placeholder="00:00:00"
                  type="text"
                  autoComplete="off"
                />
              </div>

              <div className="play-button">
                <span
                  style={{ cursor: (props.resumeLoading || props.customeTime) ? "not-allowed" : "pointer", }}
                  onClick={() => {
                    if (!props.resumeLoading && !props.customeTime) {
                      props.resumeTimeTracking(
                        row.task,
                        row.project._id,
                        row.project.project_name,
                        row.tag && row.tag.tag_name,
                        row.tag && row.tag._id,
                        row.client,
                        row.project.client_name,
                        row.date,
                        row.startTime,
                        row.endTime,
                        row.duration,
                        row.sprint ? row.sprint.sprint_name : null,
                        row.sprint ? row.sprint._id : null,
                        row._id,
                        row.billable
                      );
                    }
                  }}
                >
                  <img src={props.Play} alt="Play" />
                </span>
              </div>
            </>
          )}

          {row._id !== editedId && (
            <>
              <div className="timer-sec-input">
                <input
                  style={{ cursor: "pointer" }}
                  className={row._id === editedId ? "before-edit-input" : "before-edit-input"}
                  name="time"
                  value={`${props.formatTime(row.hr)}:${props.formatTime(row.min)}:${props.formatTime(row.sec)}`}
                  placeholder="00:00:00"
                  type="text"
                  autoComplete="off"
                  readOnly
                />
              </div>

              <div className="play-button">
                <span style={{ cursor: (props.resumeLoading || props.customeTime) ? "not-allowed" : "pointer", }} >
                  <img src={props.Play} alt="Play" />
                </span>
              </div>
            </>
          )}
        </div>

        {row._id === editedId && (
          <>
            <div className="set-btn-outer">
              {!props.isTimeInputActive && (
                <button
                  type="submit"
                  className="set-button"
                  disabled={
                    (props.isUpdateLoading ||
                      props.uFormatedTimeError ||
                      props.uEndTimeError ||
                      props.uStartTimeError ||
                      props.isTimeInputActive) &&
                    "disabled"
                  }
                >
                  {props.isUpdateLoading ? (
                    <props.ThreeDots
                      height="18"
                      width="20"
                      radius="9"
                      color="white"
                      ariaLabel="three-dots-loading"
                      wrapperStyle={{}}
                      wrapperClassName=""
                      visible={true}
                    />
                  ) : (
                    <img width="18" src={props.Update} alt="update" />
                  )}
                </button>
              )}
            </div>
          </>
        )}

        {row._id !== editedId && (
          <>
            <div className="custom-dropdown12" ref={(el) => (props.activedropdownRefs.current[row._id] = el)}>
              {/* Dropdown menu similar to main component */}
            </div>
          </>
        )}
        <div>
          {props.showPopup && props.clickId === row._id && (
            <props.TimeEntryPopup
              onClose={() => props.setShowPopup(false)}
            />
          )}
        </div>
      </Col>
    </div>
  );
};

export default ExpandedEntryRow;