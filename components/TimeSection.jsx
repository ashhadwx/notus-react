import React from 'react';
import { Col } from 'rsuite';

const TimeSection = ({
  group,
  editedId,
  timeFormat,
  startTimeEdit24,
  setStartTimeEdit24,
  endTimeEdit24,
  setEndTimeEdit24,
  startTimeEdit,
  setStartTimeEdit,
  endTimeEdit,
  setEndTimeEdit,
  uStartTimeError,
  uEndTimeError,
  setIsTimeInputActive,
  dateEdit,
  setDateEdit,
  dateOldEdit,
  setDateOldEdit,
  handleDateIconClick,
  setEditedId,
  setTaskNameEdit,
  setProjectIdEdit,
  setProjectNameEdit,
  setSprintNameEdit,
  setSprintIdEdit,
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
  validateNoAlphabets,
  moment,
  global,
  appSettings,
  datePickerRef,
  startInputRef,
  endInputRef,
  start12TimeInputRef,
  end12TimeInputRef,
  DatePicker
}) => {
  const calendarIcon = (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 14 14"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="rs-picker-toggle-caret rs-icon"
      aria-label="calendar"
      data-category="legacy"
    >
      <path d="M1 4v8.5a.5.5 0 00.5.5H8c0-.128.049-.256.146-.354.555-.555.854-1.6.854-3.146a.5.5 0 01.621-.485l.119.03A2.623 2.623 0 0012.999 6.5V4h-12zm3-2h6V0h1v2h1.5A1.5 1.5 0 0114 3.5v3a3.623 3.623 0 01-4.015 3.603c-.064 1.245-.335 2.212-.831 2.898H12.5a.5.5 0 00.5-.5v-2a.5.5 0 011 0v2a1.5 1.5 0 01-1.5 1.5h-11a1.5 1.5 0 01-1.5-1.5v-9a1.5 1.5 0 011.5-1.5H3v-2h1v2zm5 4V5h1v1h2v1h-2v1H9V7H7v2h1v1H7v2H6v-2H4v2H3v-2H1V9h2V7H1V6h2V5h1v1h2V5h1v1h2zM6 9V7H4v2h2z"></path>
    </svg>
  );

  const handleTimeClick = () => {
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
        setDateEdit(zoneConverter(group.date, global.config.getTimeZone(), "YYYY-MM-DD HH:mm:ss"));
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
        setIsTimeInputActive(true);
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

  const handleDateClick = () => {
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
        setDateEdit(zoneConverter(group.date, global.config.getTimeZone(), "YYYY-MM-DD HH:mm:ss"));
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
    <div
      className={`overview-sec-timer-date-time date-${group._id}`}
      style={{ position: "relative" }}
    >
      <Col>
        {group._id === editedId && group.entries.length === 1 ? (
          <>
            <div className="time-overview-sec">
              {timeFormat === 24 ? (
                <>
                  <input
                    ref={startInputRef}
                    type="text"
                    name="start_time"
                    value={startTimeEdit24}
                    style={{
                      backgroundColor: uStartTimeError && "#fddada",
                    }}
                    onChange={(e) => {
                      if (validateNoAlphabets(e.target.value)) {
                        setStartTimeEdit24(e.target.value);
                      }
                    }}
                    onBlur={() => {
                      if (!startTimeEdit)
                        setStartTimeEdit("7:46pm");
                      setIsTimeInputActive(false);
                    }}
                    onFocus={() =>
                      setIsTimeInputActive(true)
                    }
                    className={`${editedId === group._id ? "edit-time edit-time-start" : ""}`}
                    autoComplete="off"
                  />
                  -
                  <input
                    ref={endInputRef}
                    type="text"
                    name="end_time"
                    value={endTimeEdit24}
                    style={{
                      backgroundColor: uEndTimeError && "#fddada",
                    }}
                    onChange={(e) => {
                      if (validateNoAlphabets(e.target.value)) {
                        setEndTimeEdit24(e.target.value);
                      }
                    }}
                    onBlur={() => {
                      if (!endTimeEdit)
                        setEndTimeEdit("8:50pm");
                      setIsTimeInputActive(false);
                    }}
                    onFocus={() =>
                      setIsTimeInputActive(true)
                    }
                    className={`${editedId === group._id ? "edit-time edit-time-end" : ""}`}
                    autoComplete="off"
                  />
                </>
              ) : (
                <>
                  <input
                    ref={start12TimeInputRef}
                    type="text"
                    name="start_time"
                    value={startTimeEdit}
                    style={{ backgroundColor: uStartTimeError && "#fddada", }}
                    onChange={(e) => {
                      setStartTimeEdit(e.target.value);
                    }}
                    onBlur={() => {
                      if (!startTimeEdit)
                        setStartTimeEdit("07:46 PM");
                      setIsTimeInputActive(false);
                    }}
                    onFocus={() =>
                      setIsTimeInputActive(true)
                    }
                    className={`${editedId === group._id ? "edit-time edit-time-start" : ""}`}
                    autoComplete="off"
                  />
                  -
                  <input
                    ref={end12TimeInputRef}
                    type="text"
                    name="end_time"
                    value={endTimeEdit}
                    style={{ backgroundColor: uEndTimeError && "#fddada", }}
                    onChange={(e) => {
                      setEndTimeEdit(e.target.value);
                    }}
                    onBlur={() => {
                      if (!endTimeEdit)
                        setEndTimeEdit("08:50 PM");
                      setIsTimeInputActive(false);
                    }}
                    onFocus={() =>
                      setIsTimeInputActive(true)
                    }
                    className={`${editedId === group._id ? "edit-time edit-time-end" : ""}`}
                    autoComplete="off"
                  />
                </>
              )}
            </div>

            <div className="date-overview-sec date-overview-edit">
              <div
                onClick={handleDateIconClick}
                className="custom-date-icon"
              >
                {calendarIcon}
              </div>
              <DatePicker
                block
                name="date"
                appearance="subtle"
                value={moment(dateEdit, "YYYY-MM-DD HH:mm:ss").toDate()}
                onChange={(value) => {
                  setDateOldEdit(moment(dateEdit, "YYYY-MM-DD HH:mm:ss").toDate());
                  setDateEdit(value);
                }}
                ref={datePickerRef}
                placement="bottomEnd"
                oneTap
                timeZone={global.config.getTimeZone()}
                isoWeek={
                  appSettings.weekStartDay &&
                  appSettings.weekStartDay === "Monday"
                }
              />
            </div>
          </>
        ) : (
          <>
            <div className="time-overview-sec" onClick={handleTimeClick}>
              {timeFormat === 24 ? (
                <>
                  <input
                    style={{ cursor: "pointer" }}
                    type="text"
                    name="start_time"
                    autoComplete="off"
                    value={convertTo24HourFormatback(TimestampConverter(group.startTime))}
                    className="time-show edit-time-start"
                    readOnly
                  />
                  -
                  <input
                    style={{ cursor: "pointer" }}
                    type="text"
                    name="end_time"
                    autoComplete="off"
                    value={convertTo24HourFormatback(TimestampConverter(group.endTime))}
                    className="time-show edit-time-end"
                    readOnly
                  />
                </>
              ) : (
                <>
                  <input
                    style={{ cursor: "pointer" }}
                    type="text"
                    name="start_time"
                    autoComplete="off"
                    readOnly
                    value={TimestampConverter(group.startTime)}
                    className="time-show edit-time-start"
                  />
                  -
                  <input
                    style={{ cursor: "pointer" }}
                    type="text"
                    name="end_time"
                    autoComplete="off"
                    value={TimestampConverter(group.endTime)}
                    readOnly
                    className="time-show edit-time-end"
                  />
                </>
              )}
            </div>
            <div className="date-overview-sec" onClick={handleDateClick}>
              <div className="custom-date-icon" style={{ cursor: "pointer" }}>
                {calendarIcon}
              </div>
            </div>
          </>
        )}
      </Col>
    </div>
  );
};

export default TimeSection;