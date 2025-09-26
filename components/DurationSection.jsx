import React from 'react';
import { Col } from 'rsuite';

const DurationSection = ({
  group,
  editedId,
  uFormatedTime,
  timeShowEdit,
  uFormatedTimeError,
  resumeTimeTracking,
  resumeLoading,
  customeTime,
  isTimeInputActive,
  isUpdateLoading,
  uEndTimeError,
  uStartTimeError,
  activeDropdownId,
  activedropdownRefs,
  handleDropdownToggle,
  duplicate,
  duplicateLoading,
  handleResetClick,
  isDeleteLoading,
  deleteId,
  showPopup,
  clickId,
  setShowPopup,
  setEditedId,
  setTaskNameEdit,
  setProjectIdEdit,
  setProjectNameEdit,
  setSprintNameEdit,
  setSprintIdEdit,
  setDateEdit,
  setTagIdEdit,
  setStartTimeEdit,
  setEndTimeEdit,
  setStartTimeTemp,
  setEndTimeTemp,
  setStartTimeEdit24,
  setEndTimeEdit24,
  setClientEdit,
  setClientIdEdit,
  setBillableEdit,
  setUFormatedTime,
  setUDuration,
  setUStartTimeError,
  setUEndTimeError,
  setUFormatedTimeError,
  setClickId,
  getLockHours,
  TimestampConverter,
  convertTo24HourFormatback,
  zoneConverter,
  formatTime,
  moment,
  global,
  Play,
  Update,
  ThreeDots,
  TimeEntryPopup
}) => {
  const handleDurationClick = () => {
    if (
      getLockHours(
        moment(group.endTime)
          .tz(global.config.getTimeZone())
          .format("YYYY-MM-DD HH:mm:ss"),
        global.config.getTimeZone(),
        "YYYY-MM-DD HH:mm:ss"
      ) === true
    ) {
      if (group.entries.length === 1) {
        setEditedId(group._id);
        setTaskNameEdit(group.task);
        setProjectIdEdit(group.project._id);
        setProjectNameEdit(group.project.project_name);
        setSprintNameEdit(group.sprint?.sprint_name || "");
        setSprintIdEdit(group.sprint?._id || "");
        setDateEdit(
          zoneConverter(
            group.date,
            global.config.getTimeZone(),
            "YYYY-MM-DD HH:mm:ss"
          )
        );
        setTagIdEdit(group.tag && group.tag._id);
        setStartTimeEdit(TimestampConverter(group.startTime));
        setEndTimeEdit(TimestampConverter(group.endTime));
        setStartTimeTemp(TimestampConverter(group.startTime));
        setEndTimeTemp(TimestampConverter(group.endTime));
        setStartTimeEdit24(convertTo24HourFormatback(TimestampConverter(group.startTime)));
        setEndTimeEdit24(convertTo24HourFormatback(TimestampConverter(group.endTime)));
        setClientEdit(group.client);
        setClientIdEdit(group.clientId);
        setBillableEdit(group.billable);
        setUFormatedTime(
          `${formatTime(Math.floor(group.totalDuration / 3600)
          )}:${formatTime(Math.floor(parseInt((group.totalDuration % 3600) / 60))
          )}:${formatTime(Math.floor(group.totalDuration % 60))}`
        );
        setUDuration(group.totalDuration);
        setUStartTimeError(false);
        setUEndTimeError(false);
        setUFormatedTimeError(false);
      } else {
        // toggleGroup(groupIndex);
      }
    } else {
      setClickId(group.entries.length === 1 ? group._id : null);
    }
  };

  return (
    <div className="overview-time-edit">
      <Col>
        <div className="overview-time-edit-inner">
          {/* duration edit section */}
          {group._id === editedId && group.entries.length === 1 ? (
            <>
              <div
                className="timer-sec-input"
                style={{
                  backgroundColor: uFormatedTimeError && "#fddada",
                }}
              >
                <input
                  className={group._id === editedId && group.entries.length === 1 ? "edit-time" : "edit-time"}
                  name="time"
                  value={uFormatedTime}
                  onChange={(e) => {
                    timeShowEdit(e.target.value);
                  }}
                  placeholder="00:00:00"
                  type="text"
                  autoComplete="off"
                />
              </div>
              <div className="play-button">
                <span
                  style={{ cursor: (resumeLoading || customeTime) ? "not-allowed" : "pointer", }}
                  onClick={() => {
                    if (!resumeLoading && !customeTime) {
                      resumeTimeTracking(
                        group.task,
                        group.project._id,
                        group.project.project_name,
                        group.tag && group.tag.tag_name,
                        group.tag && group.tag._id,
                        group.client,
                        group.project.client_name,
                        group.date,
                        group.startTime,
                        group.endTime,
                        group.totalDuration,
                        group.sprint ? group.sprint.sprint_name : null,
                        group.sprint ? group.sprint._id : null,
                        group._id,
                        group.billable
                      );
                    }
                  }}
                >
                  <img src={Play} alt="Play" />
                </span>
              </div>
            </>
          ) : group._id === editedId && group.entries.length > 1 ? (
            <React.Fragment>
              <div className="timer-sec-input" onClick={handleDurationClick}>
                <input
                  style={{ cursor: "pointer" }}
                  className={group._id === editedId && group.entries.length === 1 ? "before-edit-input" : "before-edit-input"}
                  name="time"
                  value={`${formatTime(Math.floor(group.totalDuration / 3600)
                  )}:${formatTime(Math.floor(parseInt((group.totalDuration % 3600) / 60))
                  )}:${formatTime(Math.floor(group.totalDuration % 60))}`}
                  placeholder="00:00:00"
                  type="text"
                  autoComplete="off"
                  readOnly
                />
              </div>

              <div
                className="play-button"
                onClick={() => {
                  if (!resumeLoading && !customeTime) {
                    resumeTimeTracking(
                      group.task,
                      group.project._id,
                      group.project.project_name,
                      group.tag && group.tag.tag_name,
                      group.tag && group.tag._id,
                      group.client,
                      group.project.client_name,
                      group.date,
                      group.startTime,
                      group.endTime,
                      group.totalDuration,
                      group.sprint ? group.sprint.sprint_name : null,
                      group.sprint ? group.sprint._id : null,
                      group._id,
                      group.billable
                    );
                  }
                }}
              >
                <span style={{ cursor: (resumeLoading || customeTime) ? "not-allowed" : "pointer", }} >
                  <img src={Play} alt="Play" />
                </span>
              </div>
            </React.Fragment>
          ) : null}

          {/* duration edit section end */}
          {group._id !== editedId && (
            <>
              <div className="timer-sec-input" onClick={handleDurationClick}>
                <input
                  style={{ cursor: "pointer" }}
                  className={
                    group._id === editedId &&
                      group.entries.length === 1 ? "before-edit-input" : "before-edit-input"
                  }
                  name="time"
                  readOnly
                  value={`${formatTime(
                    Math.floor(group.totalDuration / 3600)
                  )}:${formatTime(
                    Math.floor(parseInt((group.totalDuration % 3600) / 60))
                  )}:${formatTime(
                    Math.floor(group.totalDuration % 60)
                  )}`}
                  placeholder="00:00:00"
                  type="text"
                  autoComplete="off"
                />
              </div>

              <div
                className="play-button"
                onClick={() => {
                  if (!resumeLoading && !customeTime) {
                    resumeTimeTracking(
                      group.task,
                      group.project._id,
                      group.project.project_name,
                      group.tag && group.tag.tag_name,
                      group.tag && group.tag._id,
                      group.client,
                      group.project.client_name,
                      group.date,
                      group.startTime,
                      group.endTime,
                      group.totalDuration,
                      group.sprint ? group.sprint.sprint_name : null,
                      group.sprint ? group.sprint._id : null,
                      group._id,
                      group.billable
                    );
                  }
                }}
              >
                <span style={{ cursor: (resumeLoading || customeTime) ? "not-allowed" : "pointer", }} >
                  <img src={Play} alt="Play" />
                </span>
              </div>
            </>
          )}
        </div>

        {group._id === editedId && group.entries.length === 1 ? (
          <div className="set-btn-outer">
            {!isTimeInputActive && (
              <button
                type="submit"
                className="set-button"
                disabled={
                  (isUpdateLoading ||
                    uFormatedTimeError ||
                    uEndTimeError ||
                    uStartTimeError ||
                    isTimeInputActive) &&
                  "disabled"
                }
              >
                {isUpdateLoading ? (
                  <ThreeDots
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
                  <img width="18" src={Update} alt="update" />
                )}
              </button>
            )}
          </div>
        ) : null}

        {group._id !== editedId && group.entries.length < 2 && (
          <div className="custom-dropdown12" ref={(el) => (activedropdownRefs.current[group._id] = el)}>
            <div
              className="dropdown-toggle1"
              onClick={() => {
                if (
                  getLockHours(
                    moment(group.endTime)
                      .tz(global.config.getTimeZone())
                      .format("YYYY-MM-DD HH:mm:ss"),
                    global.config.getTimeZone(),
                    "YYYY-MM-DD HH:mm:ss"
                  ) === true
                ) {
                  handleDropdownToggle(group._id);
                } else {
                  setClickId(group.entries.length === 1 ? group._id : null);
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

            {activeDropdownId === group._id && (
              <ul className="dropdown-menu1">
                {duplicateLoading === false ? (
                  <li
                    onClick={() => {
                      if (!duplicateLoading) {
                        duplicate(
                          group.task,
                          group.project &&
                          group.project._id,
                          group.tag &&
                          group.tag._id,
                          group.client,
                          group.project && group.project.client_name,
                          group.date,
                          group.startTime,
                          group.endTime,
                          group.totalDuration,
                          group.sprint ? group.sprint.sprint_name : null,
                          group.sprint ? group.sprint._id : null,
                          group._id,
                          group.billable
                        );
                      }
                    }}
                  >
                    <span>
                      {" "}
                      <span> Duplicate</span>
                    </span>
                  </li>
                ) : (
                  <div className="outter-load-table">
                    <ThreeDots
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
                )}
                <li
                  onClick={() =>
                    !isDeleteLoading &&
                    handleResetClick(group._id, group)
                  }
                >
                  {group._id === deleteId &&
                    isDeleteLoading ? (
                    <div className="outter-load-table">
                      <ThreeDots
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
              {showPopup &&
                clickId === group._id &&
                group.entries.length === 1 && (
                  <TimeEntryPopup
                    onClose={() => setShowPopup(false)}
                  />
                )}
            </div>
          </div>
        )}
        <div>
          {showPopup &&
            clickId === group._id &&
            group.entries.length > 1 && (
              <TimeEntryPopup
                onClose={() => setShowPopup(false)}
              />
            )}
        </div>
      </Col>
    </div>
  );
};

export default DurationSection;