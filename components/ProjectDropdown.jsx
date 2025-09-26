import React from 'react';
import { Col } from 'rsuite';

const ProjectDropdown = ({
  group,
  groupIndex,
  editedId,
  projectEditDropdownOpen,
  setProjectEditDropdownOpen,
  projectStatusFilter,
  setProjectStatusFilter,
  filter,
  setFilter,
  selectedClients,
  setSelectedClients,
  selectedProject,
  setSelectedProject,
  projectNameEdit,
  sprintNameEdit,
  clientEdit,
  projectIdEdit,
  setSprintIdEdit,
  setSprintNameEdit,
  setProjectIdEdit,
  setProjectNameEdit,
  setClientEdit,
  setClientIdEdit,
  setBillableEdit,
  setTagEditDropdownOpen,
  setClickId,
  setEditedId,
  setTaskNameEdit,
  setDateEdit,
  setTagIdEdit,
  setStartTimeEdit,
  setEndTimeEdit,
  setStartTimeTemp,
  setEndTimeTemp,
  setStartTimeEdit24,
  setEndTimeEdit24,
  setUFormatedTime,
  setUDuration,
  setUStartTimeError,
  setUEndTimeError,
  setUFormatedTimeError,
  toggleGroup,
  getLockHours,
  TimestampConverter,
  convertTo24HourFormatback,
  zoneConverter,
  formatTime,
  currentTextCount,
  projectName,
  moment,
  global,
  user,
  userTypeConsts,
  filteredClientData,
  projectEditDropdownRef,
  projectStatusDropdownRef,
  isProjectStatusDropdownOpen,
  toggleProjectStatusDropdown,
  handleProjectStatusChange,
  TopArrow,
  DownArrow
}) => {
  const handleProjectClick = () => {
    if (getLockHours(
      moment(group.endTime).tz(global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"),
      global.config.getTimeZone(),
      "YYYY-MM-DD HH:mm:ss"
    ) === true) {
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
        setStartTimeEdit24(convertTo24HourFormatback(TimestampConverter(group.startTime)));
        setEndTimeEdit24(convertTo24HourFormatback(TimestampConverter(group.endTime)));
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
  };

  return (
    <div className="project-sprint-outer col" ref={projectEditDropdownRef}>
      {group._id === editedId && group.entries.length === 1 ? (
        <>
          <Col
            className="cursor"
            onClick={() => {
              setClickId(group.entries.length === 1 ? group._id : null);
              setProjectEditDropdownOpen(!projectEditDropdownOpen);
              setProjectStatusFilter("Active");
              setFilter("");
              setSelectedClients(new Set());
              setSelectedProject(null);
              setTagEditDropdownOpen(false);
              setUStartTimeError(false);
              setUEndTimeError(false);
              setUFormatedTimeError(false);
            }}
          >
            <span
              className={`tooltip-tracker ${currentTextCount(
                projectNameEdit,
                sprintNameEdit && sprintNameEdit,
                clientEdit && clientEdit
              ) < 21 ? "small" : "large"}`}
            >
              {projectName ? projectNameEdit : projectNameEdit}
              {`${sprintNameEdit ? ` - ${sprintNameEdit}` : ""}`}
              <input
                type="hidden"
                name="project"
                value={projectIdEdit}
              />
              <div className="project-name-tracker">
                {clientEdit}
              </div>
            </span>
            <span
              className={`project-tracker-inner ${currentTextCount(projectNameEdit, sprintNameEdit && sprintNameEdit, clientEdit && clientEdit) < 21 ? "small" : "large"}`}
              style={{
                display: "inline-block",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
                height: "22px",
              }}
            >
              {projectName ? projectNameEdit : projectNameEdit}
              {`${sprintNameEdit ? ` - ${sprintNameEdit}` : ""}`}
              <input type="hidden" name="project" value={projectIdEdit} />
              <div className="project-name-tracker">
                {clientEdit}
              </div>
            </span>
          </Col>
          {projectEditDropdownOpen && (
            <div className="custom-dropdown new-active-inactive">
              {(user.userType === userTypeConsts.SUPER_ADMIN || user.userType === userTypeConsts.ADMIN) && (
                <>
                  <div className="user-status-dropdown">
                    <div className="user-status-dropdown-label" htmlFor="projectStatusFilter">Filter by Status</div>
                    <div className="custom-dropdown-user" ref={projectStatusDropdownRef}>
                      <div className="showing-name" onClick={toggleProjectStatusDropdown}>
                        {projectStatusFilter ? projectStatusFilter : "Active"}
                      </div>
                    </div>
                  </div>
                  {isProjectStatusDropdownOpen && (
                    <ul className="status-list">
                      <li
                        onClick={() => handleProjectStatusChange("All")}
                        className={projectStatusFilter === "All" ? "selected-item" : ""}
                      >
                        All
                      </li>
                      <li
                        onClick={() => handleProjectStatusChange("Active")}
                        className={projectStatusFilter === "Active" ? "selected-item" : ""}
                      >
                        Active
                      </li>
                      <li
                        onClick={() => handleProjectStatusChange("Inactive")}
                        className={projectStatusFilter === "Inactive" ? "selected-item" : ""}
                      >
                        Inactive
                      </li>
                    </ul>
                  )}
                </>
              )}
              <div className="top-search-tracker-for">
                <input
                  type="text"
                  className="search-bar"
                  placeholder="Find Project or Client"
                  value={filter}
                  onChange={(e) => {
                    const filterValue = e.target.value;
                    setFilter(filterValue);
                    if (filterValue === "") {
                      setSelectedClients(new Set());
                    } else {
                      // Check if the filtered project exists under any client
                      const matchingClients =
                        filteredClientData.filter(
                          (client) =>
                            client.projects.some(
                              (project) =>
                                project.project_name.toLowerCase().includes(filterValue.toLowerCase()) &&
                                (projectStatusFilter === "All" ? true
                                  : projectStatusFilter === "Active"
                                    ? project.is_active === true
                                    : project.is_active === false)
                            )
                        );
                      setSelectedClients(
                        new Set(matchingClients)
                      );
                    }
                  }}
                  autoComplete="off"
                />
              </div>
              <ul className={`tracker-who-list client-list client-list-filter ${(user.userType !== userTypeConsts.SUPER_ADMIN && user.userType !== userTypeConsts.ADMIN) ? 'filter-active-no' : ''}`}>
                {filteredClientData.map((client) => (
                  <div key={client._id} className="main-outer-item-dd">
                    <div className={`client-name1 ${selectedClients.has(client) ? "selected" : ""}`}
                      onClick={() => {
                        setClickId(group.entries.length === 1 ? group._id : null);
                        if (client.projects.filter(
                          (project) =>
                            project.project_name.toLowerCase().includes(filter.toLowerCase()) &&
                            (projectStatusFilter === "All"
                              ? true
                              : projectStatusFilter === "Active"
                                ? project.is_active === true
                                : project.is_active === false)
                        ).length > 0) {
                          // Toggle the client in the Set
                          const newSelectedClients = new Set(selectedClients);
                          if (selectedClients.has(client)) {
                            newSelectedClients.delete(client);
                          } else {
                            newSelectedClients.add(client);
                          }
                          setSelectedClients(newSelectedClients);
                        }
                      }}
                    >
                      <span className="main-project">
                        {client.client_name}{" "}
                      </span>
                      {client.projects.filter((project) => project.project_name.toLowerCase().includes(filter.toLowerCase()) &&
                        (projectStatusFilter === "All" ? true : projectStatusFilter === "Active" ? project.is_active === true : project.is_active === false)).length > 0 && (
                          <span className={`arrow ${selectedClients.has(client) ? "open" : ""}`}>
                            <span className="main-project-title">
                              {client.projects.filter(
                                (project) =>
                                  project.project_name
                                    .toLowerCase()
                                    .includes(filter.toLowerCase()) &&
                                  (projectStatusFilter === "All" ? true : projectStatusFilter === "Active" ? project.is_active === true : project.is_active === false)
                              ).length}{" "}
                              Projects
                            </span>
                            {selectedClients.has(client) ? (
                              <img src={TopArrow} alt="Open" />
                            ) : (
                              <img src={DownArrow} alt="Close" />
                            )}
                          </span>
                        )}
                    </div>
                    {selectedClients.has(client) && (
                      <div className="project-name1-outer">
                        {/* Render projects under the selected client */}
                        {client.projects.filter((project) =>
                          project.project_name.toLowerCase().includes(filter.toLowerCase()) &&
                          (projectStatusFilter === "All" ? true : projectStatusFilter === "Active" ? project.is_active === true : project.is_active === false)).length === 0 ? (
                          <div>
                            {" "} No projects under this client{" "}
                          </div>
                        ) : (
                          client.projects
                            .filter((project) =>
                              project.project_name
                                .toLowerCase()
                                .includes(filter.toLowerCase()) &&
                              (projectStatusFilter === "All" ? true
                                : projectStatusFilter === "Active"
                                  ? project.is_active === true
                                  : project.is_active === false)
                            )
                            .sort((a, b) =>
                              a.project_name.localeCompare(b.project_name)
                            )
                            .map((project) => (
                              <div key={project._id}>
                                <div className={`project-name1 ${selectedProject === project ? "selected" : ""}`}>
                                  <div
                                    onClick={(e) => {
                                      setSprintIdEdit("");
                                      setSprintNameEdit("");
                                      setProjectIdEdit(project._id);
                                      setProjectNameEdit(project.project_name);
                                      setClientEdit(client.client_name);
                                      setClientIdEdit(client._id);
                                      setBillableEdit(project.is_billable);
                                      setProjectEditDropdownOpen(false);
                                    }}
                                  >
                                    <span className="project-dd-title">
                                      {project.project_name}{" "}
                                    </span>
                                  </div>
                                  <div>
                                    {project.sprints.length > 0 && (
                                      <span
                                        className={`arrow ${selectedProject === project ? "open" : ""}`}
                                        onClick={() =>
                                          setSelectedProject(selectedProject === project ? null : project)
                                        }
                                      >
                                        <span className="main-project-title">
                                          {project.sprints.length}{" "} Sprints
                                        </span>
                                        {selectedProject === project ? (
                                          <img src={TopArrow} alt="Open" />
                                        ) : (
                                          <img src={DownArrow} alt="Close" />
                                        )}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                {selectedProject === project && (
                                  <div>
                                    {/* Render sprints under the selected project */}
                                    {project.sprints.length === 0 ? (
                                      <div>
                                        No sprints under this project
                                      </div>
                                    ) : (
                                      <ul className="sprint-list">
                                        {project.sprints
                                          .sort((a, b) =>
                                            a.sprint_name.localeCompare(b.sprint_name)
                                          )
                                          .map(
                                            (sprint) => (
                                              <li key={sprint._id}
                                                onClick={(e) => {
                                                  setSprintIdEdit(sprint._id);
                                                  setSprintNameEdit(sprint.sprint_name);
                                                  setProjectIdEdit(project._id);
                                                  setProjectNameEdit(project.project_name);
                                                  setClientEdit(client.client_name);
                                                  setClientIdEdit(client._id);
                                                  setBillableEdit(project.is_billable);
                                                  setProjectEditDropdownOpen(false);
                                                }}
                                              >
                                                {sprint.sprint_name}
                                              </li>
                                            )
                                          )}
                                      </ul>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </ul>
            </div>
          )}
        </>
      ) : group._id === editedId && group.entries.length > 1 ? (
        <React.Fragment>
          <Col
            className={
              getLockHours(
                moment(group.endTime)
                  .tz(global.config.getTimeZone())
                  .format("YYYY-MM-DD HH:mm:ss"),
                global.config.getTimeZone(),
                "YYYY-MM-DD HH:mm:ss"
              ) === true
                ? "cursor"
                : "cursor"
            }
            onClick={handleProjectClick}
          >
            <span
              className={`tooltip-tracker ${currentTextCount(
                group.project?.project_name,
                group.sprint?.sprint_name,
                group.client
              ) < 21
                ? "small"
                : "large"
                }`}
            >
              {group.project.project_name}{" "}
              {`${group.sprint ? ` - ${group.sprint.sprint_name}` : ""}`}
              <div className="project-name-tracker">
                {group.client}
              </div>
            </span>
            <span
              className={`project-tracker-inner 11  ${currentTextCount(
                group.project?.project_name,
                group.sprint?.sprint_name,
                group.client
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
              {group.project.project_name}{" "}
              {`${group.sprint ? ` - ${group.sprint.sprint_name}` : ""}`}
              <div className="project-name-tracker">
                {group.client}
              </div>
            </span>
          </Col>
        </React.Fragment>
      ) : null}

      {group._id !== editedId && (
        <Col
          className={
            getLockHours(
              moment(group.endTime)
                .tz(global.config.getTimeZone())
                .format("YYYY-MM-DD HH:mm:ss"),
              global.config.getTimeZone(),
              "YYYY-MM-DD HH:mm:ss"
            ) === true ? "cursor" : "cursor"
          }
          onClick={handleProjectClick}
        >
          <span
            className={`tooltip-tracker ${currentTextCount(
              group.project.project_name,
              group.sprint && group.sprint.sprint_name,
              group.client && group.client
            ) < 21 ? "small" : "large"}`}
          >
            {group.project.project_name}
            {`${group.sprint ? ` - ${group.sprint.sprint_name}` : ""}`}
            <div className="project-name-tracker">
              {group.client}
            </div>
          </span>
          <span
            className={`project-tracker-inner 11  ${currentTextCount(
              group.project.project_name,
              group.sprint && group.sprint.sprint_name,
              group.client && group.client
            ) < 21 ? "small" : "large"}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              height: "22px",
            }}
          >
            {group.project.project_name}
            {`${group.sprint ? ` - ${group.sprint.sprint_name}` : ""}`}
            <div className="project-name-tracker">
              {group.client}
            </div>
          </span>
        </Col>
      )}
    </div>
  );
};

export default ProjectDropdown;