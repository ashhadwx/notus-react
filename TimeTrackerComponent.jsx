import React, { useState, useRef } from 'react';
import { Card, Col, DatePicker } from 'rsuite';
import { ThreeDots } from 'react-loader-spinner';
import moment from 'moment-timezone';

// Import your assets and utilities
import Play from './assets/Play.png';
import Update from './assets/Update.png';
import TopArrow from './assets/TopArrow.png';
import DownArrow from './assets/DownArrow.png';

// Import your utility functions (you'll need to create these)
import { 
  getLockHours, 
  TimestampConverter, 
  convertTo24HourFormatback,
  zoneConverter,
  formatTime,
  validateNoAlphabets,
  currentTextCount
} from './utils/timeUtils';

// Import constants
import { userTypeConsts } from './constants/userTypes';

// Import child components
import MyComponent from './components/MyComponent';
import TimeEntryPopup from './components/TimeEntryPopup';
import ProjectDropdown from './components/ProjectDropdown';
import TagSection from './components/TagSection';
import TimeSection from './components/TimeSection';
import DurationSection from './components/DurationSection';

const TimeTrackerComponent = ({
  groupedData,
  global,
  user,
  appSettings,
  timeFormat,
  // State variables
  editedId,
  setEditedId,
  taskNameEdit,
  setTaskNameEdit,
  projectIdEdit,
  setProjectIdEdit,
  projectNameEdit,
  setProjectNameEdit,
  sprintNameEdit,
  setSprintNameEdit,
  sprintIdEdit,
  setSprintIdEdit,
  dateEdit,
  setDateEdit,
  tagIdEdit,
  setTagIdEdit,
  startTimeEdit,
  setStartTimeEdit,
  endTimeEdit,
  setEndTimeEdit,
  startTimeTemp,
  setStartTimeTemp,
  endTimeTemp,
  setEndTimeTemp,
  startTimeEdit24,
  setStartTimeEdit24,
  endTimeEdit24,
  setEndTimeEdit24,
  clientEdit,
  setClientEdit,
  clientIdEdit,
  setClientIdEdit,
  billableEdit,
  setBillableEdit,
  uFormatedTime,
  setUFormatedTime,
  uDuration,
  setUDuration,
  uStartTimeError,
  setUStartTimeError,
  uEndTimeError,
  setUEndTimeError,
  uFormatedTimeError,
  setUFormatedTimeError,
  projectEditDropdownOpen,
  setProjectEditDropdownOpen,
  tagEditDropdownOpen,
  setTagEditDropdownOpen,
  projectStatusFilter,
  setProjectStatusFilter,
  filter,
  setFilter,
  selectedClients,
  setSelectedClients,
  selectedProject,
  setSelectedProject,
  expandedGroups,
  activeDropdownId,
  setActiveDropdownId,
  isTimeInputActive,
  setIsTimeInputActive,
  dateOldEdit,
  setDateOldEdit,
  projectName,
  tagEdit,
  setTagEdit,
  clickId,
  setClickId,
  showPopup,
  setShowPopup,
  deleteId,
  customeTime,
  // Loading states
  isUpdateLoading,
  duplicateLoading,
  isDeleteLoading,
  resumeLoading,
  // Dropdown states
  isProjectStatusDropdownOpen,
  isProjectStatusMobileDropdownOpen,
  isProjectStatusMergeDropdownOpen,
  isProjectStatusMobileMergeDropdownOpen,
  // Data
  filteredClientData,
  filteredTagItems,
  // Refs
  projectEditDropdownRef,
  projectStatusDropdownRef,
  projectStatusMobileDropdownRef,
  projectStatusMergeDropdownRef,
  projectStatusMobileMergeDropdownRef,
  datePickerRef,
  startInputRef,
  endInputRef,
  start12TimeInputRef,
  end12TimeInputRef,
  startRowInputRef,
  endRowInputRef,
  start12TimeRowInputRef,
  end12TimeRowInputRef,
  activedropdownRefs,
  // Functions
  updateTimer2,
  toggleGroup,
  handleOpenPopup,
  handleDateIconClick,
  timeShowEdit,
  handleTagInputChange,
  resumeTimeTracking,
  duplicate,
  handleResetClick,
  handleDropdownToggle,
  toggleProjectStatusDropdown,
  toggleProjectStatusMobileDropdown,
  toggleProjectStatusMergeDropdown,
  toggleProjectStatusMobileMergeDropdown,
  handleProjectStatusChange
}) => {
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
                
                {/* Main Group Container */}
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
                      
                      {/* Task Name Section */}
                      <TaskNameSection 
                        group={group}
                        groupIndex={groupIndex}
                        editedId={editedId}
                        taskNameEdit={taskNameEdit}
                        setTaskNameEdit={setTaskNameEdit}
                        setEditedId={setEditedId}
                        setProjectEditDropdownOpen={setProjectEditDropdownOpen}
                        setTagEditDropdownOpen={setTagEditDropdownOpen}
                        setProjectIdEdit={setProjectIdEdit}
                        setProjectNameEdit={setProjectNameEdit}
                        setSprintNameEdit={setSprintNameEdit}
                        setSprintIdEdit={setSprintIdEdit}
                        setDateEdit={setDateEdit}
                        setTagIdEdit={setTagIdEdit}
                        setStartTimeEdit={setStartTimeEdit}
                        setEndTimeEdit={setEndTimeEdit}
                        setStartTimeTemp={setStartTimeTemp}
                        setEndTimeTemp={setEndTimeTemp}
                        setStartTimeEdit24={setStartTimeEdit24}
                        setEndTimeEdit24={setEndTimeEdit24}
                        setClientEdit={setClientEdit}
                        setClientIdEdit={setClientIdEdit}
                        setBillableEdit={setBillableEdit}
                        setUFormatedTime={setUFormatedTime}
                        setUDuration={setUDuration}
                        setUStartTimeError={setUStartTimeError}
                        setUEndTimeError={setUEndTimeError}
                        setUFormatedTimeError={setUFormatedTimeError}
                        setClickId={setClickId}
                        toggleGroup={toggleGroup}
                        getLockHours={getLockHours}
                        TimestampConverter={TimestampConverter}
                        convertTo24HourFormatback={convertTo24HourFormatback}
                        zoneConverter={zoneConverter}
                        formatTime={formatTime}
                        moment={moment}
                        global={global}
                        MyComponent={MyComponent}
                      />

                      {/* Project/Sprint Section - Desktop */}
                      <ProjectDropdown 
                        group={group}
                        groupIndex={groupIndex}
                        editedId={editedId}
                        projectEditDropdownOpen={projectEditDropdownOpen}
                        setProjectEditDropdownOpen={setProjectEditDropdownOpen}
                        projectStatusFilter={projectStatusFilter}
                        setProjectStatusFilter={setProjectStatusFilter}
                        filter={filter}
                        setFilter={setFilter}
                        selectedClients={selectedClients}
                        setSelectedClients={setSelectedClients}
                        selectedProject={selectedProject}
                        setSelectedProject={setSelectedProject}
                        projectNameEdit={projectNameEdit}
                        sprintNameEdit={sprintNameEdit}
                        clientEdit={clientEdit}
                        projectIdEdit={projectIdEdit}
                        setSprintIdEdit={setSprintIdEdit}
                        setSprintNameEdit={setSprintNameEdit}
                        setProjectIdEdit={setProjectIdEdit}
                        setProjectNameEdit={setProjectNameEdit}
                        setClientEdit={setClientEdit}
                        setClientIdEdit={setClientIdEdit}
                        setBillableEdit={setBillableEdit}
                        setTagEditDropdownOpen={setTagEditDropdownOpen}
                        setClickId={setClickId}
                        setEditedId={setEditedId}
                        setTaskNameEdit={setTaskNameEdit}
                        setDateEdit={setDateEdit}
                        setTagIdEdit={setTagIdEdit}
                        setStartTimeEdit={setStartTimeEdit}
                        setEndTimeEdit={setEndTimeEdit}
                        setStartTimeTemp={setStartTimeTemp}
                        setEndTimeTemp={setEndTimeTemp}
                        setStartTimeEdit24={setStartTimeEdit24}
                        setEndTimeEdit24={setEndTimeEdit24}
                        setUFormatedTime={setUFormatedTime}
                        setUDuration={setUDuration}
                        setUStartTimeError={setUStartTimeError}
                        setUEndTimeError={setUEndTimeError}
                        setUFormatedTimeError={setUFormatedTimeError}
                        toggleGroup={toggleGroup}
                        getLockHours={getLockHours}
                        TimestampConverter={TimestampConverter}
                        convertTo24HourFormatback={convertTo24HourFormatback}
                        zoneConverter={zoneConverter}
                        formatTime={formatTime}
                        currentTextCount={currentTextCount}
                        projectName={projectName}
                        moment={moment}
                        global={global}
                        user={user}
                        userTypeConsts={userTypeConsts}
                        filteredClientData={filteredClientData}
                        projectEditDropdownRef={projectEditDropdownRef}
                        projectStatusDropdownRef={projectStatusDropdownRef}
                        projectStatusMobileDropdownRef={projectStatusMobileDropdownRef}
                        isProjectStatusDropdownOpen={isProjectStatusDropdownOpen}
                        isProjectStatusMobileDropdownOpen={isProjectStatusMobileDropdownOpen}
                        toggleProjectStatusDropdown={toggleProjectStatusDropdown}
                        toggleProjectStatusMobileDropdown={toggleProjectStatusMobileDropdown}
                        handleProjectStatusChange={handleProjectStatusChange}
                        TopArrow={TopArrow}
                        DownArrow={DownArrow}
                      />

                      {/* Mobile Options Dropdown */}
                      <MobileOptionsDropdown 
                        group={group}
                        activeDropdownId={activeDropdownId}
                        activedropdownRefs={activedropdownRefs}
                        handleDropdownToggle={handleDropdownToggle}
                        getLockHours={getLockHours}
                        setClickId={setClickId}
                        duplicate={duplicate}
                        duplicateLoading={duplicateLoading}
                        handleResetClick={handleResetClick}
                        isDeleteLoading={isDeleteLoading}
                        deleteId={deleteId}
                        showPopup={showPopup}
                        clickId={clickId}
                        setShowPopup={setShowPopup}
                        TimeEntryPopup={TimeEntryPopup}
                        ThreeDots={ThreeDots}
                        moment={moment}
                        global={global}
                      />
                    </div>

                    <div className="outer-right-sec-overview">
                      <div className="overview-sec-timer-inner-right">
                        
                        {/* Mobile Project Section */}
                        <MobileProjectSection 
                          group={group}
                          editedId={editedId}
                          projectEditDropdownOpen={projectEditDropdownOpen}
                          setProjectEditDropdownOpen={setProjectEditDropdownOpen}
                          projectStatusFilter={projectStatusFilter}
                          setProjectStatusFilter={setProjectStatusFilter}
                          filter={filter}
                          setFilter={setFilter}
                          selectedClients={selectedClients}
                          setSelectedClients={setSelectedClients}
                          selectedProject={selectedProject}
                          setSelectedProject={setSelectedProject}
                          projectNameEdit={projectNameEdit}
                          sprintNameEdit={sprintNameEdit}
                          clientEdit={clientEdit}
                          projectIdEdit={projectIdEdit}
                          setSprintIdEdit={setSprintIdEdit}
                          setSprintNameEdit={setSprintNameEdit}
                          setProjectIdEdit={setProjectIdEdit}
                          setProjectNameEdit={setProjectNameEdit}
                          setClientEdit={setClientEdit}
                          setClientIdEdit={setClientIdEdit}
                          setBillableEdit={setBillableEdit}
                          setTagEditDropdownOpen={setTagEditDropdownOpen}
                          currentTextCount={currentTextCount}
                          projectName={projectName}
                          user={user}
                          userTypeConsts={userTypeConsts}
                          filteredClientData={filteredClientData}
                          projectEditDropdownRef={projectEditDropdownRef}
                          projectStatusMobileMergeDropdownRef={projectStatusMobileMergeDropdownRef}
                          isProjectStatusMobileMergeDropdownOpen={isProjectStatusMobileMergeDropdownOpen}
                          toggleProjectStatusMobileMergeDropdown={toggleProjectStatusMobileMergeDropdown}
                          handleProjectStatusChange={handleProjectStatusChange}
                          TopArrow={TopArrow}
                          DownArrow={DownArrow}
                        />

                        {/* Tag and Timer Section */}
                        <div className="tag-section-mobile-section">
                          <TagSection 
                            group={group}
                            editedId={editedId}
                            tagEditDropdownOpen={tagEditDropdownOpen}
                            setTagEditDropdownOpen={setTagEditDropdownOpen}
                            setProjectEditDropdownOpen={setProjectEditDropdownOpen}
                            tagEdit={tagEdit}
                            setTagEdit={setTagEdit}
                            setTagIdEdit={setTagIdEdit}
                            tagIdEdit={tagIdEdit}
                            filteredTagItems={filteredTagItems}
                            handleTagInputChange={handleTagInputChange}
                            setEditedId={setEditedId}
                            setTaskNameEdit={setTaskNameEdit}
                            setProjectIdEdit={setProjectIdEdit}
                            setProjectNameEdit={setProjectNameEdit}
                            setSprintNameEdit={setSprintNameEdit}
                            setSprintIdEdit={setSprintIdEdit}
                            setDateEdit={setDateEdit}
                            setStartTimeEdit={setStartTimeEdit}
                            setEndTimeEdit={setEndTimeEdit}
                            setStartTimeTemp={setStartTimeTemp}
                            setEndTimeTemp={setEndTimeTemp}
                            setStartTimeEdit24={setStartTimeEdit24}
                            setEndTimeEdit24={setEndTimeEdit24}
                            setClientEdit={setClientEdit}
                            setClientIdEdit={setClientIdEdit}
                            setBillableEdit={setBillableEdit}
                            setUFormatedTime={setUFormatedTime}
                            setUDuration={setUDuration}
                            setUStartTimeError={setUStartTimeError}
                            setUEndTimeError={setUEndTimeError}
                            setUFormatedTimeError={setUFormatedTimeError}
                            setClickId={setClickId}
                            getLockHours={getLockHours}
                            TimestampConverter={TimestampConverter}
                            convertTo24HourFormatback={convertTo24HourFormatback}
                            zoneConverter={zoneConverter}
                            formatTime={formatTime}
                            moment={moment}
                            global={global}
                          />

                          {/* Billable Section */}
                          <BillableSection 
                            group={group}
                            editedId={editedId}
                            billableEdit={billableEdit}
                          />

                          {/* Time Section */}
                          <TimeSection 
                            group={group}
                            editedId={editedId}
                            timeFormat={timeFormat}
                            startTimeEdit24={startTimeEdit24}
                            setStartTimeEdit24={setStartTimeEdit24}
                            endTimeEdit24={endTimeEdit24}
                            setEndTimeEdit24={setEndTimeEdit24}
                            startTimeEdit={startTimeEdit}
                            setStartTimeEdit={setStartTimeEdit}
                            endTimeEdit={endTimeEdit}
                            setEndTimeEdit={setEndTimeEdit}
                            uStartTimeError={uStartTimeError}
                            uEndTimeError={uEndTimeError}
                            setIsTimeInputActive={setIsTimeInputActive}
                            dateEdit={dateEdit}
                            setDateEdit={setDateEdit}
                            dateOldEdit={dateOldEdit}
                            setDateOldEdit={setDateOldEdit}
                            handleDateIconClick={handleDateIconClick}
                            setEditedId={setEditedId}
                            setTaskNameEdit={setTaskNameEdit}
                            setProjectIdEdit={setProjectIdEdit}
                            setProjectNameEdit={setProjectNameEdit}
                            setSprintNameEdit={setSprintNameEdit}
                            setSprintIdEdit={setSprintIdEdit}
                            setTagIdEdit={setTagIdEdit}
                            setStartTimeEdit={setStartTimeEdit}
                            setEndTimeEdit={setEndTimeEdit}
                            setStartTimeTemp={setStartTimeTemp}
                            setEndTimeTemp={setEndTimeTemp}
                            setStartTimeEdit24={setStartTimeEdit24}
                            setEndTimeEdit24={setEndTimeEdit24}
                            setClientEdit={setClientEdit}
                            setClientIdEdit={setClientIdEdit}
                            setBillableEdit={setBillableEdit}
                            setUFormatedTime={setUFormatedTime}
                            setUDuration={setUDuration}
                            setUStartTimeError={setUStartTimeError}
                            setUEndTimeError={setUEndTimeError}
                            setUFormatedTimeError={setUFormatedTimeError}
                            setClickId={setClickId}
                            getLockHours={getLockHours}
                            TimestampConverter={TimestampConverter}
                            convertTo24HourFormatback={convertTo24HourFormatback}
                            zoneConverter={zoneConverter}
                            formatTime={formatTime}
                            validateNoAlphabets={validateNoAlphabets}
                            moment={moment}
                            global={global}
                            appSettings={appSettings}
                            datePickerRef={datePickerRef}
                            startInputRef={startInputRef}
                            endInputRef={endInputRef}
                            start12TimeInputRef={start12TimeInputRef}
                            end12TimeInputRef={end12TimeInputRef}
                            DatePicker={DatePicker}
                          />

                          {/* Duration Section */}
                          <DurationSection 
                            group={group}
                            editedId={editedId}
                            uFormatedTime={uFormatedTime}
                            timeShowEdit={timeShowEdit}
                            uFormatedTimeError={uFormatedTimeError}
                            resumeTimeTracking={resumeTimeTracking}
                            resumeLoading={resumeLoading}
                            customeTime={customeTime}
                            isTimeInputActive={isTimeInputActive}
                            isUpdateLoading={isUpdateLoading}
                            uEndTimeError={uEndTimeError}
                            uStartTimeError={uStartTimeError}
                            activeDropdownId={activeDropdownId}
                            activedropdownRefs={activedropdownRefs}
                            handleDropdownToggle={handleDropdownToggle}
                            duplicate={duplicate}
                            duplicateLoading={duplicateLoading}
                            handleResetClick={handleResetClick}
                            isDeleteLoading={isDeleteLoading}
                            deleteId={deleteId}
                            showPopup={showPopup}
                            clickId={clickId}
                            setShowPopup={setShowPopup}
                            setEditedId={setEditedId}
                            setTaskNameEdit={setTaskNameEdit}
                            setProjectIdEdit={setProjectIdEdit}
                            setProjectNameEdit={setProjectNameEdit}
                            setSprintNameEdit={setSprintNameEdit}
                            setSprintIdEdit={setSprintIdEdit}
                            setDateEdit={setDateEdit}
                            setTagIdEdit={setTagIdEdit}
                            setStartTimeEdit={setStartTimeEdit}
                            setEndTimeEdit={setEndTimeEdit}
                            setStartTimeTemp={setStartTimeTemp}
                            setEndTimeTemp={setEndTimeTemp}
                            setStartTimeEdit24={setStartTimeEdit24}
                            setEndTimeEdit24={setEndTimeEdit24}
                            setClientEdit={setClientEdit}
                            setClientIdEdit={setClientIdEdit}
                            setBillableEdit={setBillableEdit}
                            setUFormatedTime={setUFormatedTime}
                            setUDuration={setUDuration}
                            setUStartTimeError={setUStartTimeError}
                            setUEndTimeError={setUEndTimeError}
                            setUFormatedTimeError={setUFormatedTimeError}
                            setClickId={setClickId}
                            getLockHours={getLockHours}
                            TimestampConverter={TimestampConverter}
                            convertTo24HourFormatback={convertTo24HourFormatback}
                            zoneConverter={zoneConverter}
                            formatTime={formatTime}
                            moment={moment}
                            global={global}
                            Play={Play}
                            Update={Update}
                            ThreeDots={ThreeDots}
                            TimeEntryPopup={TimeEntryPopup}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Groups - Individual Entries */}
                  {expandedGroups.includes(groupIndex) &&
                    group.entries.length > 1 &&
                    group.entries.map((row, index) => (
                      <ExpandedEntryRow 
                        key={row._id}
                        row={row}
                        index={index}
                        group={group}
                        editedId={editedId}
                        taskNameEdit={taskNameEdit}
                        setTaskNameEdit={setTaskNameEdit}
                        setEditedId={setEditedId}
                        setProjectEditDropdownOpen={setProjectEditDropdownOpen}
                        setTagEditDropdownOpen={setTagEditDropdownOpen}
                        setProjectIdEdit={setProjectIdEdit}
                        setProjectNameEdit={setProjectNameEdit}
                        setSprintNameEdit={setSprintNameEdit}
                        setSprintIdEdit={setSprintIdEdit}
                        setDateEdit={setDateEdit}
                        setTagIdEdit={setTagIdEdit}
                        setStartTimeEdit={setStartTimeEdit}
                        setEndTimeEdit={setEndTimeEdit}
                        setStartTimeTemp={setStartTimeTemp}
                        setEndTimeTemp={setEndTimeTemp}
                        setStartTimeEdit24={setStartTimeEdit24}
                        setEndTimeEdit24={setEndTimeEdit24}
                        setClientEdit={setClientEdit}
                        setClientIdEdit={setClientIdEdit}
                        setBillableEdit={setBillableEdit}
                        setUFormatedTime={setUFormatedTime}
                        setUDuration={setUDuration}
                        setUStartTimeError={setUStartTimeError}
                        setUEndTimeError={setUEndTimeError}
                        setUFormatedTimeError={setUFormatedTimeError}
                        setClickId={setClickId}
                        // ... all other props needed for the expanded entry
                        projectEditDropdownOpen={projectEditDropdownOpen}
                        projectStatusFilter={projectStatusFilter}
                        setProjectStatusFilter={setProjectStatusFilter}
                        filter={filter}
                        setFilter={setFilter}
                        selectedClients={selectedClients}
                        setSelectedClients={setSelectedClients}
                        selectedProject={selectedProject}
                        setSelectedProject={setSelectedProject}
                        projectNameEdit={projectNameEdit}
                        sprintNameEdit={sprintNameEdit}
                        clientEdit={clientEdit}
                        projectIdEdit={projectIdEdit}
                        setBillableEdit={setBillableEdit}
                        tagEditDropdownOpen={tagEditDropdownOpen}
                        tagEdit={tagEdit}
                        setTagEdit={setTagEdit}
                        tagIdEdit={tagIdEdit}
                        setTagIdEdit={setTagIdEdit}
                        billableEdit={billableEdit}
                        timeFormat={timeFormat}
                        startTimeEdit24={startTimeEdit24}
                        setStartTimeEdit24={setStartTimeEdit24}
                        endTimeEdit24={endTimeEdit24}
                        setEndTimeEdit24={setEndTimeEdit24}
                        startTimeEdit={startTimeEdit}
                        setStartTimeEdit={setStartTimeEdit}
                        endTimeEdit={endTimeEdit}
                        setEndTimeEdit={setEndTimeEdit}
                        uStartTimeError={uStartTimeError}
                        uEndTimeError={uEndTimeError}
                        setIsTimeInputActive={setIsTimeInputActive}
                        dateEdit={dateEdit}
                        setDateEdit={setDateEdit}
                        dateOldEdit={dateOldEdit}
                        setDateOldEdit={setDateOldEdit}
                        uFormatedTime={uFormatedTime}
                        timeShowEdit={timeShowEdit}
                        uFormatedTimeError={uFormatedTimeError}
                        resumeTimeTracking={resumeTimeTracking}
                        resumeLoading={resumeLoading}
                        customeTime={customeTime}
                        isTimeInputActive={isTimeInputActive}
                        isUpdateLoading={isUpdateLoading}
                        activeDropdownId={activeDropdownId}
                        activedropdownRefs={activedropdownRefs}
                        handleDropdownToggle={handleDropdownToggle}
                        duplicate={duplicate}
                        duplicateLoading={duplicateLoading}
                        handleResetClick={handleResetClick}
                        isDeleteLoading={isDeleteLoading}
                        deleteId={deleteId}
                        showPopup={showPopup}
                        clickId={clickId}
                        setShowPopup={setShowPopup}
                        user={user}
                        userTypeConsts={userTypeConsts}
                        filteredClientData={filteredClientData}
                        filteredTagItems={filteredTagItems}
                        handleTagInputChange={handleTagInputChange}
                        handleDateIconClick={handleDateIconClick}
                        appSettings={appSettings}
                        global={global}
                        moment={moment}
                        getLockHours={getLockHours}
                        TimestampConverter={TimestampConverter}
                        convertTo24HourFormatback={convertTo24HourFormatback}
                        zoneConverter={zoneConverter}
                        formatTime={formatTime}
                        validateNoAlphabets={validateNoAlphabets}
                        currentTextCount={currentTextCount}
                        MyComponent={MyComponent}
                        Play={Play}
                        Update={Update}
                        ThreeDots={ThreeDots}
                        TimeEntryPopup={TimeEntryPopup}
                        TopArrow={TopArrow}
                        DownArrow={DownArrow}
                        DatePicker={DatePicker}
                        projectEditDropdownRef={projectEditDropdownRef}
                        projectStatusMergeDropdownRef={projectStatusMergeDropdownRef}
                        projectStatusMobileMergeDropdownRef={projectStatusMobileMergeDropdownRef}
                        isProjectStatusMergeDropdownOpen={isProjectStatusMergeDropdownOpen}
                        isProjectStatusMobileMergeDropdownOpen={isProjectStatusMobileMergeDropdownOpen}
                        toggleProjectStatusMergeDropdown={toggleProjectStatusMergeDropdown}
                        toggleProjectStatusMobileMergeDropdown={toggleProjectStatusMobileMergeDropdown}
                        handleProjectStatusChange={handleProjectStatusChange}
                        datePickerRef={datePickerRef}
                        startRowInputRef={startRowInputRef}
                        endRowInputRef={endRowInputRef}
                        start12TimeRowInputRef={start12TimeRowInputRef}
                        end12TimeRowInputRef={end12TimeRowInputRef}
                      />
                    ))}
                </div>
              </>
            </form>
          </React.Fragment>
        ))}
    </Card.Body>
  );
};

// Component for Task Name Section
const TaskNameSection = ({ 
  group, 
  groupIndex, 
  editedId, 
  taskNameEdit, 
  setTaskNameEdit,
  MyComponent,
  ...props 
}) => {
  return (
    <div className="project-name">
      {group.entries.length > 1 && (
        <div
          onClick={() => props.toggleGroup(groupIndex)}
          style={{ cursor: "pointer" }}
          className="count-merge"
        >
          <span>{group.entries.length}</span>
        </div>
      )}
      <Col
        className={
          props.getLockHours(
            props.moment(group.endTime)
              .tz(props.global.config.getTimeZone())
              .format("YYYY-MM-DD HH:mm:ss"),
            props.global.config.getTimeZone(),
            "YYYY-MM-DD HH:mm:ss"
          )
            ? "cursor"
            : "cursor"
        }
        onClick={() => {
          props.setClickId(group.entries.length === 1 ? group._id : null);
          if (props.getLockHours(
            props.moment(group.endTime).tz(props.global.config.getTimeZone()).format("YYYY-MM-DD HH:mm:ss"), 
            props.global.config.getTimeZone(), 
            "YYYY-MM-DD HH:mm:ss"
          ) === true) {
            if (group.entries.length === 1) {
              props.setEditedId(group._id);
              props.setProjectEditDropdownOpen(false);
              props.setTagEditDropdownOpen(false);
              props.setTaskNameEdit(group.task);
              props.setProjectIdEdit(group.project._id);
              props.setProjectNameEdit(group.project.project_name);
              if (group.sprint) {
                props.setSprintNameEdit(group.sprint.sprint_name);
                props.setSprintIdEdit(group.sprint._id);
              } else {
                props.setSprintIdEdit("");
                props.setSprintNameEdit("");
              }
              props.setDateEdit(
                props.zoneConverter(
                  group.date,
                  props.global.config.getTimeZone(),
                  "YYYY-MM-DD HH:mm:ss"
                )
              );
              props.setTagIdEdit(group.tag && group.tag._id);
              props.setStartTimeEdit(props.TimestampConverter(group.startTime));
              props.setEndTimeEdit(props.TimestampConverter(group.endTime));
              props.setStartTimeTemp(props.TimestampConverter(group.startTime));
              props.setEndTimeTemp(props.TimestampConverter(group.endTime));
              props.setStartTimeEdit24(
                props.convertTo24HourFormatback(props.TimestampConverter(group.startTime))
              );
              props.setEndTimeEdit24(
                props.convertTo24HourFormatback(props.TimestampConverter(group.endTime))
              );
              props.setClientEdit(group.client);
              props.setClientIdEdit(group.clientId);
              props.setBillableEdit(group.billable);
              props.setUFormatedTime(
                `${props.formatTime(Math.floor(group.totalDuration / 3600))}:${props.formatTime(
                  Math.floor(parseInt((group.totalDuration % 3600) / 60))
                )}:${props.formatTime(Math.floor(group.totalDuration % 60))}`
              );
              props.setUDuration(group.totalDuration);
              props.setUStartTimeError(false);
              props.setUEndTimeError(false);
              props.setUFormatedTimeError(false);
            } else {
              props.toggleGroup(groupIndex);
            }
          } else {
            if (group.entries.length === 1) {
              props.setClickId(group._id);
            } else {
              props.toggleGroup(groupIndex);
              props.setClickId(null);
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
            className={group._id === editedId && group.entries.length === 1 ? "input-edit-project" : "input-bg input-edit-project"}
            style={{ textOverflow: "ellipsis" }}
            autoComplete="off"
          />
        ) : group._id === editedId && group.entries.length > 1 ? (
          <React.Fragment>
            {group.task.length > 20 && (
              <span className="tooltip-tracker testq">
                {group.task}
              </span>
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

        {group._id !== editedId && (
          <MyComponent
            group={group}
            editedId={editedId}
          />
        )}
      </Col>
    </div>
  );
};

// Component for Billable Section
const BillableSection = ({ group, editedId, billableEdit }) => {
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

  const isBillable = editedId === group._id ? billableEdit === true : group.billable === true;

  return (
    <div className="billable-section">
      <div className={`billable-timing-sec ${isBillable ? 'billable-timing' : 'non-billable-timing'}`}>
        {isBillable ? billableIcon : nonBillableIcon}
      </div>
    </div>
  );
};

// Component for Mobile Options Dropdown
const MobileOptionsDropdown = ({ 
  group, 
  activeDropdownId, 
  activedropdownRefs, 
  handleDropdownToggle,
  getLockHours,
  setClickId,
  duplicate,
  duplicateLoading,
  handleResetClick,
  isDeleteLoading,
  deleteId,
  showPopup,
  clickId,
  setShowPopup,
  TimeEntryPopup,
  ThreeDots,
  moment,
  global
}) => {
  return (
    <div
      className="custom-dropdown12"
      style={{ display: "none" }}
      ref={(el) => (activedropdownRefs.current[group._id] = el)}
    >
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
          <circle cx="2" cy="2" r="2" fill="#96A8BA" />
          <circle cx="2" cy="10" r="2" fill="#96A8BA" />
          <circle cx="2" cy="18" r="2" fill="#96A8BA" />
        </svg>
      </div>
      {activeDropdownId === group._id && (
        <ul className="dropdown-menu1">
          <li
            onClick={() => {
              if (!duplicateLoading) {
                duplicate(
                  group.task,
                  group.project._id,
                  group.tag._id,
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
            <span>
              {duplicateLoading ? (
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
                "Duplicate"
              )}
            </span>
          </li>
          <li
            onClick={() =>
              !isDeleteLoading &&
              handleResetClick(group._id, group)
            }
          >
            {group._id === deleteId && isDeleteLoading ? (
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
          group.entries.length > 1 && (
            <TimeEntryPopup
              onClose={() => setShowPopup(false)}
            />
          )}
      </div>
    </div>
  );
};

export default TimeTrackerComponent;