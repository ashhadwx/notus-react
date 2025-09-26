return (
  <Card.Body className="body-mg">
    {groupedData
      .sort((a, b) => {
        const taskComparison = a.task.trim().localeCompare(b.task.trim());
        return new Date(b.date) - new Date(a.date);
      })
      .map((group, groupIndex) => (
        <React.Fragment key={groupIndex}>
          <form onSubmit={updateTimer2}>
            <>
              <input type="hidden" name="id" value={group._id} />
              {/* start */}
              <div
                className={`timetracker-inner data-time-tracker overview-sec-timer date-${group._id} ${
                  group._id === editedId && group.entries.length === 1 ? "editer" : ""
                }`}
                style={{
                  backgroundColor:
                    group._id === editedId && group.entries.length === 1
                      ? "#f0f7f9"
                      : getLockHours(
                          moment(group.endTime).tz(global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"),
                          global.config.getTimeZone(),
                          "YYYY-MM-DD HH:mm:ss"
                        ) === false
                      ? "#fff"
                      : "",
                  opacity:
                    group._id === editedId && group.entries.length === 1
                      ? "1"
                      : getLockHours(
                          moment(group.endTime).tz(global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"),
                          global.config.getTimeZone(),
                          "YYYY-MM-DD HH:mm:ss"
                        ) === false
                      ? "1"
                      : "",
                }}
                onClick={() => {
                  if (
                    getLockHours(
                      moment(group.endTime).tz(global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"),
                      global.config.getTimeZone(),
                      "YYYY-MM-DD HH:mm:ss"
                    ) === false
                  ) {
                    handleOpenPopup();
                  } else {
                    setClickId(group.entries.length === 1 ? group._id : null);
                  }
                }}
              >
                <div className="merge-tracker">
                  <div className="overview-sec-timer-inner">
                    <div className="project-name">
                      {group.entries.length > 1 && (
                        <div
                          onClick={() => toggleGroup(groupIndex)}
                          style={{ cursor: "pointer" }}
                          className="count-merge"
                        >
                          <span>{group.entries.length}</span>
                        </div>
                      )}
                      <Col
                        className={
                          getLockHours(
                            moment(group.endTime)
                              .tz(global.config.getTimeZone())
                              .format("YYYY-MM-DD HH:mm:ss"),
                            global.config.getTimeZone(),
                            "YYYY-MM-DD HH:mm:ss"
                          )
                            ? "cursor"
                            : "cursor"
                        }
                        onClick={() => {
                          setClickId(group.entries.length === 1 ? group._id : null);
                          if (
                            getLockHours(
                              moment(group.endTime).tz(global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"),
                              global.config.getTimeZone(),
                              "YYYY-MM-DD HH:mm:ss"
                            ) === true
                          ) {
                            if (group.entries.length === 1) {
                              setEditedId(group._id);
                              setProjectEditDropdownOpen(false);
                              setTagEditDropdownOpen(false);
                              setTaskNameEdit(group.task);
                              setProjectIdEdit(group.project._id);
                              setProjectNameEdit(group.project.project_name);
                              if (group.sprint) {
                                setSprintNameEdit(group.sprint.sprint_name);
                                setSprintIdEdit(group.sprint._id);
                              } else {
                                setSprintIdEdit("");
                                setSprintNameEdit("");
                              }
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
                              setStartTimeEdit24(
                                convertTo24HourFormatback(TimestampConverter(group.startTime))
                              );
                              setEndTimeEdit24(
                                convertTo24HourFormatback(TimestampConverter(group.endTime))
                              );
                              setClientEdit(group.client);
                              setClientIdEdit(group.clientId);
                              setBillableEdit(group.billable);
                              setUFormatedTime(
                                `${formatTime(Math.floor(group.totalDuration / 3600))}:${formatTime(
                                  Math.floor(parseInt((group.totalDuration % 3600) / 60))
                                )}:${formatTime(Math.floor(group.totalDuration % 60))}`
                              );
                              setUDuration(group.totalDuration);
                              setUStartTimeError(false);
                              setUEndTimeError(false);
                              setUFormatedTimeError(false);
                            } else {
                              toggleGroup(groupIndex);
                            }
                          } else {
                            if (group.entries.length === 1) {
                              setClickId(group._id);
                            } else {
                              toggleGroup(groupIndex);
                              setClickId(null);
                            }
                          }
                        }}
                      >
                        {group._id === editedId && group.entries.length === 1 ? (
                          <input
                            type="text"
                            name="task"
                            value={taskNameEdit}
                            onChange={(e) => setTaskNameEdit(e.target.value)}
                            placeholder="Regular Input"
                            className={
                              group._id === editedId && group.entries.length === 1
                                ? "input-edit-project"
                                : "input-bg input-edit-project"
                            }
                            style={{ textOverflow: "ellipsis" }}
                            autoComplete="off"
                          />
                        ) : group._id === editedId && group.entries.length > 1 ? (
                          <React.Fragment>
                            {group.task.length > 20 && (
                              <span className="tooltip-tracker testq">{group.task}</span>
                            )}
                            <input
                              type="text"
                              name="task"
                              value={group.task}
                              placeholder="Regular Input"
                              style={{ textOverflow: "ellipsis" }}
                              autoComplete="off"
                            />
                          </React.Fragment>
                        ) : null}

                        {group._id !== editedId && <MyComponent group={group} editedId={editedId} />}
                      </Col>
                    </div>