
import { useState } from "react";

import "../styles/AttendanceLeave.css";

const initialAttendance = [];

const initialHolidays = [];

export default function AttendanceLeave() {
  const [activeTab, setActiveTab] = useState("attendance");

  const [attendance, setAttendance] = useState(initialAttendance);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [leaveType, setLeaveType] = useState("Casual Leave");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");

  const [leaveRequests, setLeaveRequests] = useState([]);

  const today = new Date().toLocaleDateString("en-CA");
  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const formatTime = () =>
    new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  const handleCheckIn = () => {
    if (checkIn) return;

    const time = formatTime();
    setCheckIn(time);

    setAttendance((previous) => [
      {
        date: today,
        checkIn: time,
        checkOut: "",
        status: "Present",
      },
      ...previous,
    ]);
  };

  const handleCheckOut = () => {
    if (!checkIn || checkOut) return;

    const time = formatTime();
    setCheckOut(time);

    setAttendance((previous) =>
      previous.map((record) =>
        record.date === today
          ? { ...record, checkOut: time }
          : record
      )
    );
  };

  const handleLeaveSubmit = (event) => {
    event.preventDefault();

    if (!fromDate || !toDate || !reason.trim()) {
      alert("Please complete all leave application fields.");
      return;
    }

    if (toDate < fromDate) {
      alert("End date cannot be earlier than start date.");
      return;
    }

    const request = {
      id: Date.now(),
      type: leaveType,
      from: fromDate,
      to: toDate,
      reason: reason.trim(),
      appliedOn: today,
      status: "Pending",
    };

    setLeaveRequests((previous) => [request, ...previous]);

    setFromDate("");
    setToDate("");
    setReason("");

    alert("Leave application submitted successfully.");
    setActiveTab("history");
  };

  const presentDays = attendance.filter(
    (record) => record.status === "Present"
  ).length;

  const absentDays = attendance.filter(
    (record) => record.status === "Absent"
  ).length;

  const lateDays = attendance.filter(
    (record) => record.status === "Late"
  ).length;

  const pendingLeaves = leaveRequests.filter(
    (request) => request.status === "Pending"
  ).length;

  const approvedLeaves = leaveRequests.filter(
    (request) => request.status === "Approved"
  ).length;

  const rejectedLeaves = leaveRequests.filter(
    (request) => request.status === "Rejected"
  ).length;

  const tabs = [
    { id: "attendance", label: "Daily Attendance", icon: "◷" },
    { id: "monthly", label: "Monthly Records", icon: "▦" },
    { id: "apply", label: "Apply Leave", icon: "＋" },
    { id: "balance", label: "Leave Balance", icon: "◉" },
    { id: "history", label: "Leave History", icon: "▤" },
    { id: "holidays", label: "Holidays", icon: "☆" },
  ];

  const renderAttendance = () => (
    <>
      <div className="attendance-welcome">
        <div>
          <span>ATTENDANCE MANAGEMENT</span>
          <h2>Daily Attendance</h2>
          <p>Record and monitor your daily working hours.</p>
        </div>

        <div className="attendance-date">
          <span>Today's Date</span>
          <strong>{today}</strong>
        </div>
      </div>

      <div className="attendance-summary-grid">
        <div className="attendance-summary-card">
          <span className="summary-icon present-icon">✓</span>
          <p>Present Days</p>
          <h2>{presentDays}</h2>
        </div>

        <div className="attendance-summary-card">
          <span className="summary-icon absent-icon">✕</span>
          <p>Absent Days</p>
          <h2>{absentDays}</h2>
        </div>

        <div className="attendance-summary-card">
          <span className="summary-icon late-icon">◷</span>
          <p>Late Days</p>
          <h2>{lateDays}</h2>
        </div>
      </div>

      <div className="attendance-action-panel">
        <div className="attendance-panel-heading">
          <div>
            <h3>Today's Work Session</h3>
            <p>Check in when you start work and check out when you finish.</p>
          </div>

          <span className="attendance-live-status">
            {checkIn
              ? checkOut
                ? "Completed"
                : "In Progress"
              : "Not Started"}
          </span>
        </div>

        <div className="attendance-clock-grid">
          <div className="attendance-clock-card">
            <span>CHECK IN TIME</span>
            <h2>{checkIn || "--:--"}</h2>
            <small>Work starting time</small>
          </div>

          <div className="attendance-clock-card">
            <span>CHECK OUT TIME</span>
            <h2>{checkOut || "--:--"}</h2>
            <small>Work ending time</small>
          </div>
        </div>

        <div className="attendance-buttons">
          <button
            type="button"
            className="checkin-button"
            onClick={handleCheckIn}
            disabled={Boolean(checkIn)}
          >
            ✓ Check In
          </button>

          <button
            type="button"
            className="checkout-button"
            onClick={handleCheckOut}
            disabled={!checkIn || Boolean(checkOut)}
          >
            ⇥ Check Out
          </button>
        </div>

        <p className="attendance-note">
          Attendance actions are currently local frontend demonstrations.
          They will be connected to the attendance API later.
        </p>
      </div>

      <div className="attendance-table-panel">
        <div className="attendance-panel-heading">
          <div>
            <h3>Today's Attendance Record</h3>
            <p>Your recorded check-in and check-out details.</p>
          </div>
        </div>

        <AttendanceTable records={attendance.filter(
          (record) => record.date === today
        )} />
      </div>
    </>
  );

  const renderMonthly = () => (
    <div className="attendance-table-panel">
      <div className="attendance-page-heading">
        <span>ATTENDANCE REPORT</span>
        <h2>Monthly Attendance Records</h2>
        <p>Review your daily attendance throughout the month.</p>
      </div>

      <div className="monthly-attendance-info">
        <div>
          <span>Selected Month</span>
          <strong>{currentMonth}</strong>
        </div>

        <div>
          <span>Present</span>
          <strong>{presentDays}</strong>
        </div>

        <div>
          <span>Absent</span>
          <strong>{absentDays}</strong>
        </div>

        <div>
          <span>Late</span>
          <strong>{lateDays}</strong>
        </div>
      </div>

      <AttendanceTable records={attendance} />
    </div>
  );

  const renderApplyLeave = () => (
    <div className="leave-form-panel">
      <div className="attendance-page-heading">
        <span>LEAVE MANAGEMENT</span>
        <h2>Apply for Leave</h2>
        <p>Submit your leave request for manager approval.</p>
      </div>

      <form onSubmit={handleLeaveSubmit}>
        <div className="leave-form-grid">
          <div className="leave-form-field">
            <label>Leave Type</label>
            <select
              value={leaveType}
              onChange={(event) => setLeaveType(event.target.value)}
            >
              <option>Casual Leave</option>
              <option>Sick Leave</option>
              <option>Earned Leave</option>
              <option>Personal Leave</option>
              <option>Unpaid Leave</option>
            </select>
          </div>

          <div className="leave-form-field">
            <label>From Date</label>
            <input
              type="date"
              value={fromDate}
              min={today}
              onChange={(event) => setFromDate(event.target.value)}
              required
            />
          </div>

          <div className="leave-form-field">
            <label>To Date</label>
            <input
              type="date"
              value={toDate}
              min={fromDate || today}
              onChange={(event) => setToDate(event.target.value)}
              required
            />
          </div>

          <div className="leave-form-field leave-full-width">
            <label>Reason for Leave</label>
            <textarea
              rows="5"
              placeholder="Enter your reason for requesting leave..."
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              required
            />
          </div>
        </div>

        <div className="leave-form-footer">
          <p>Your request will remain pending until reviewed.</p>

          <button type="submit" className="submit-leave-button">
            Submit Leave Application →
          </button>
        </div>
      </form>
    </div>
  );

  const renderBalance = () => (
    <>
      <div className="attendance-page-heading">
        <span>LEAVE MANAGEMENT</span>
        <h2>My Leave Balance</h2>
        <p>View your available and utilized leave entitlement.</p>
      </div>

      <div className="leave-balance-grid">
        {[
          { title: "Total Allocated", value: "--", icon: "▦" },
          { title: "Used Leaves", value: "--", icon: "✓" },
          { title: "Remaining Leaves", value: "--", icon: "◉" },
          { title: "Pending Requests", value: pendingLeaves, icon: "◷" },
        ].map((item) => (
          <div className="leave-balance-card" key={item.title}>
            <span>{item.icon}</span>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="attendance-empty-panel">
        <span>◉</span>
        <h3>Leave balance information</h3>
        <p>
          Your allocated, used and remaining leave details will appear
          here when connected to the leave management API.
        </p>
      </div>
    </>
  );

  const renderHistory = () => (
    <div className="attendance-table-panel">
      <div className="attendance-page-heading">
        <span>LEAVE MANAGEMENT</span>
        <h2>Leave Application History</h2>
        <p>Track your submitted leave requests and their status.</p>
      </div>

      <div className="leave-status-summary">
        <div>
          <span>Pending</span>
          <strong>{pendingLeaves}</strong>
        </div>

        <div>
          <span>Approved</span>
          <strong>{approvedLeaves}</strong>
        </div>

        <div>
          <span>Rejected</span>
          <strong>{rejectedLeaves}</strong>
        </div>
      </div>

      <div className="attendance-table-scroll">
        <table className="attendance-data-table">
          <thead>
            <tr>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Applied On</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {leaveRequests.length === 0 ? (
              <tr>
                <td colSpan="6" className="attendance-no-data">
                  No leave applications submitted yet.
                </td>
              </tr>
            ) : (
              leaveRequests.map((request) => (
                <tr key={request.id}>
                  <td>{request.type}</td>
                  <td>{request.from}</td>
                  <td>{request.to}</td>
                  <td>{request.appliedOn}</td>
                  <td>{request.reason}</td>
                  <td>
                    <span className={`leave-status ${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="attendance-note">
        Approval and rejection will be updated by the authorized manager
        through the backend.
      </p>
    </div>
  );

  const renderHolidays = () => (
    <div className="attendance-table-panel">
      <div className="attendance-page-heading">
        <span>COMPANY CALENDAR</span>
        <h2>Company Holidays</h2>
        <p>View upcoming company holidays and important dates.</p>
      </div>

      <div className="attendance-table-scroll">
        <table className="attendance-data-table">
          <thead>
            <tr>
              <th>Holiday Name</th>
              <th>Date</th>
              <th>Day</th>
            </tr>
          </thead>

          <tbody>
            {initialHolidays.length === 0 ? (
              <tr>
                <td colSpan="3" className="attendance-no-data">
                  Company holiday information is not available yet.
                </td>
              </tr>
            ) : (
              initialHolidays.map((holiday, index) => (
                <tr key={index}>
                  <td>{holiday.name}</td>
                  <td>{holiday.date}</td>
                  <td>{holiday.day}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "monthly":
        return renderMonthly();
      case "apply":
        return renderApplyLeave();
      case "balance":
        return renderBalance();
      case "history":
        return renderHistory();
      case "holidays":
        return renderHolidays();
      default:
        return renderAttendance();
    }
  };

  return (
    <div className="attendance-leave-page">
      <div className="attendance-top-heading">
        <div>
          <span>EMPLOYEE SELF SERVICE</span>
          <h1>Attendance & Leave Management</h1>
          <p>Manage your working hours and leave applications.</p>
        </div>

        <div className="attendance-top-icon">◷</div>
      </div>

      <div className="attendance-tabs">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            className={activeTab === tab.id ? "active" : ""}
            onClick={() => setActiveTab(tab.id)}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className="attendance-content">
        {renderContent()}
      </div>
    </div>
  );
}

function AttendanceTable({ records }) {
  return (
    <div className="attendance-table-scroll">
      <table className="attendance-data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan="4" className="attendance-no-data">
                No attendance records available yet.
              </td>
            </tr>
          ) : (
            records.map((record, index) => (
              <tr key={`${record.date}-${index}`}>
                <td>{record.date}</td>
                <td>{record.checkIn || "--"}</td>
                <td>{record.checkOut || "--"}</td>
                <td>
                  <span className={`attendance-status ${record.status.toLowerCase()}`}>
                    {record.status}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
