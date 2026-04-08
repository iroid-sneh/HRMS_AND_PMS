# HRMS Requirements Specification

## 1. Employee Onboarding Workflow

### 1.1 Status Transition: "Upcoming Joinee"

- **Trigger:** When HR changes a candidate's status to **"Hired"**.
- **Mandatory Fields to Prompt:**
    - Joining Date
    - Type (Dropdown: Intern, Fresher, Experienced)
    - Compensation (Salary or Stipend amount)
    - Probation Period (e.g., 3 months, 6 months)
    - Agreement Time (Duration of the contract)
- **Visibility:** Hired candidates appear in the **Upcoming Joining List** only. They do not appear in the active Employees List until their actual joining date.

### 1.2 Onboarding Tasks & Checklist

- [ ] **Document Management:** Upload agreement documents and official employee documents.
- [ ] **IT Provisioning:** Create internal accounts and login details.
- [ ] **Inventory:** Assign Employee Kit (Laptop, ID, etc.).
- [ ] **Profile Completion:** Employee fills out the personal details form.
- [ ] **Org Mapping:** Assign Designation, Department, and Reporting Manager (Reportee).
- [ ] **Activation:** Automatic move to the **Employees List** on the joining date.

---

## 2. Employee Self-Service (Form)

HR can send a notification/email with a link for the employee to fill in the following:

- **Personal:** Birth date, Anniversary date (if married), Blood group.
- **Identity:** Pan number, Aadhar number.
- **Contact:** Address, Emergency Number 1, Emergency Number 2.
- **Health:** Any health-related issues.

---

## 3. Automated Calculations & Data Persistence

The system must automatically calculate and **lock/save** the data for each month (it should not change retroactively):

- **Total Years of Experience:** (Previous experience + iRoid experience).
- **iRoid Experience:** Specific tenure within the company.
- **Financial Rates:**
    - **Day Rate:** (Monthly Salary / Days in Month).
    - **Hourly Rate:** (Day Rate / Standard working hours).
- **Leave Balances:** Real-time display of Total Taken and Pending Leaves.

---

## 4. Notification & Reminder Engine

Alerts must be sent to **HR and Super Admin** for the following events:

### 4.1 Milestones & Events

- Upcoming Holidays.
- Employee Birthdays.
- Marriage Anniversaries.
- Work Anniversaries.
- Joining Employees & Leaving Employees.
- **Internship Ending Reminders** (Priority).

### 4.2 Leave Reminders (Sequence)

Notifications for upcoming leaves must trigger:

- 3 days before.
- 2 days before.
- 1 day before.
- On the same day.

---

## 5. Primary Goals (Phase 1)

1.  **Reminders:** Birthday, Anniversary, and Internship Ending alerts.
2.  **Leave Portal:** Accurate leave calculation to replace manual tracking.
3.  **Efficiency:** Automated workflow from hiring to active employee status.
