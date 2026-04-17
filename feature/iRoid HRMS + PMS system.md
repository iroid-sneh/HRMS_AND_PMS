**iRoid HRMS \+ PMS**

This project is about building a **single unified business operations platform** that combines **HRMS and PMS** into one system for software companies like iRoid Solutions. Instead of using separate tools for employees, attendance, leave, payroll, projects, milestones, tasks, bugs, builds, timesheets, reviews, and internal work management, this platform will bring everything into one connected solution. The system will help manage the complete employee lifecycle from recruitment to exit, while also giving strong control over fixed-price, milestone-based project delivery, team workload, build quality, client feedback, and daily execution tracking.

The main goal of this platform is to give management a clear and accurate view of both **people operations and project operations** from one place. It will help reduce manual follow-up, improve coordination between HR and delivery teams, strengthen time and leave accuracy, track project progress and remaining effort properly, and support better decision-making through dashboards, reports, reminders, approvals, and automated workflows. In the future, the same system can also be offered as a **SaaS product** to other companies, with multi-company support, role-based access, custom branding, and modular features.

## **1\. Platform and SaaS Foundation**

This module defines the product at the system level. It makes the platform ready for internal use now and future SaaS sale later.

### **A. Tenant and Company Setup**

1. **Multi Company Setup**. The system should allow multiple companies to use the same platform with separate data, settings, users, and branding.  
2. **Tenant Data Isolation**. Each company’s data should remain fully separate and secure so one company cannot access another company’s records.  
3. **Company Profile Setup**. Each company should be able to set its name, logo, contact details, address, timezone, and basic system configuration.  
4. **Company Branding**. The system should support company logo, color theme, email branding, and basic white label identity.  
5. **Custom Subdomain Support**. Each company should be able to access the system through its own branded URL.

### **B. Plans and Commercial Controls**

1. **Subscription Plan Structure**. The system should support multiple plans such as Core, Growth, and Premium with different module access.  
2. **Plan Wise Usage Limits**. Each plan should be able to define limits for users, projects, storage, automations, and advanced reports.  
3. **Feature Flags**. Admins should be able to enable or disable selected features company wise.  
4. **Trial Workspace Setup**. New prospects should be able to get a trial version with limited access and expiry rules.  
5. **SaaS Billing Readiness**. The architecture should support subscription billing, GST invoices, and renewal management in future.

### **C. Platform Administration**

1. **Master Super Admin Panel**. A top level panel should let your team manage all companies, plans, usage, and support issues.  
2. **Company Admin Panel**. Each company should have its own admin panel to manage settings, users, workflows, and modules.  
3. **Customer Onboarding Wizard**. New companies should get a guided setup flow to configure the platform quickly.  
4. **Customer Success Tracking**. The platform should track usage, adoption, inactive modules, and support readiness for each company.  
5. **Demo Workspace Templates**. The system should support ready templates for software companies, service agencies, and internal teams.

---

## **2\. Organization Structure and Shared Master Setup**

This module contains the common masters used by both HRMS and PMS. It should be configured only once and reused everywhere.

### **A. Organization Structure**

1. **Branch Setup**. The system should allow multiple branches or office locations for one company.  
2. **Department Setup**. The system should support departments such as Development, Design, QA, HR, BDE, SEO, Marketing, and Operations.  
3. **Division Setup**. Companies should be able to define divisions or business units for better reporting and management.  
4. **Team Setup**. The system should support team grouping under departments or project functions.  
5. **Reporting Hierarchy Setup**. HR and admins should be able to define reporting manager and hierarchy relationships clearly.

### **B. Employee Classification Masters**

1. **Designation Master**. The platform should manage roles like Junior Developer, Senior QA, Team Lead, Project Manager, HR Executive, and others.  
2. **Grade and Level Master**. Companies should be able to create grades, bands, and levels for HR and compensation control.  
3. **Employment Type Master**. The system should support intern, fresher, experienced, contract, consultant, and other employee types.  
4. **Work Location Master**. Users should be assignable to office, remote, hybrid, or client-site work locations.  
5. **Cost Center Master**. Companies should be able to assign departments and projects to cost centers for reporting and cost analysis.

### **C. System Masters**

1. **Shift Master**. HR should be able to create shifts, weekly offs, and work schedules.  
2. **Leave Type Master**. Leave categories such as casual, sick, earned, unpaid, internship leave, and comp off should be configurable.  
3. **Expense Category Master**. Finance and HR should manage expense categories like travel, internet, office purchase, and reimbursement types.  
4. **Project Type Master**. PMS should support fixed price, hourly, retainer, support, internal, and research project types.  
5. **Task Type Master**. Common work item types should be configurable and reusable across departments.

---

## **3\. User Management, Roles, Permissions, and Security**

This module controls access, visibility, and action rights across the full system.

### **A. User and Access Setup**

1. **User Invitation and Activation**. Admins should be able to invite employees, managers, clients, and guests into the system.  
2. **Role Based Access Control**. Permissions should be driven by roles such as HR, PM, Team Lead, Employee, Finance, and Super Admin.  
3. **Custom Role Creation**. Companies should be able to create custom roles based on their internal structure.  
4. **Module Wise Permissions**. Access should be controllable separately for HRMS, PMS, payroll, reviews, analytics, and admin settings.  
5. **Project Wise and Team Wise Access**. Users should only see the records relevant to their team, department, or assigned projects.

### **B. Security Controls**

1. **Two Factor Authentication**. Sensitive users should have an extra authentication layer for better security.  
2. **Session Management**. Users should be able to view and control active sessions across devices.  
3. **IP Restriction**. Companies should be able to restrict selected users to approved office networks if needed.  
4. **Single Sign On Readiness**. The system should support single sign on with Google or Microsoft in future.  
5. **Password and Login Security**. The system should enforce secure password policies and track failed login attempts.

### **C. Audit and Traceability**

1. **User Activity Logs**. All important create, edit, delete, approve, and export actions should be logged.  
2. **Sensitive Action Logs**. High risk actions like payroll changes, permission edits, and score overrides should be tracked separately.  
3. **File Access Logs**. File viewing and download actions should be recorded for security and accountability.  
4. **Role Change Logs**. Every permission change should be logged with user, date, and reason.  
5. **Approval Audit Trail**. Each approval should maintain full history of approver, decision, comment, and time.

---

## **4\. Employee Master and Common People Directory**

This is the single employee source of truth for the whole unified system.

### **A. Employee Core Profile**

1. **Employee ID Generation**. The system should automatically generate employee IDs using company rules.  
2. **Personal Details**. Profiles should store name, date of birth, gender, contact details, address, and marital status.  
3. **Official Details**. Each employee should have department, designation, grade, joining date, and reporting manager.  
4. **Bank and Statutory Details**. HR should maintain bank details, PAN, Aadhaar, tax details, and payroll identifiers.  
5. **Emergency and Health Details**. The system should capture emergency contacts, blood group, and health related concerns.

### **B. Employee Lifecycle Data**

1. **Joining and Confirmation Details**. Joining date, probation period, and confirmation date should be tracked properly.  
2. **Transfer and Promotion History**. Department changes, promotions, manager changes, and location changes should be stored historically.  
3. **Exit and Archive Management**. Exited employees should move to a separate archive without losing records.  
4. **Employee Timeline**. A full timeline should show important HR events and lifecycle changes in one place.  
5. **Experience Calculations**. The system should calculate total years of experience and iRoid experience automatically.

### **C. Directory and Organization Visibility**

1. **Employee Directory**. Users should be able to search employees by name, department, role, and location.  
2. **Organization Chart**. The system should visually display reporting hierarchy and team structure.  
3. **Active and Inactive Views**. HR should be able to filter active, upcoming, and exited employees easily.  
4. **Bulk Import and Export**. HR should be able to import and export employee records in bulk.  
5. **CV and Profile Attachments**. Employee profiles should support CV, agreement, and supporting document uploads.

---

## **5\. Recruitment and Candidate Management**

This module manages the complete candidate lifecycle before joining.

### **A. Candidate Data Capture**

1. **Candidate Profile Entry**. HR should be able to store candidate name, email, phone, city, experience, and technology.  
2. **Resume Upload**. Candidate profiles should allow resume and supporting file attachments.  
3. **Salary Details**. Current salary and expected salary should be visible only to HR and Super Admin.  
4. **Notice Period Tracking**. The system should store time before joining or notice period clearly.  
5. **Custom Candidate Form**. HR should be able to add custom questions and candidate answers as part of the profile.

### **B. Interview and Practical Workflow**

1. **Practical Scheduling**. HR should be able to schedule practical rounds with date, time, and responsible interviewer.  
2. **Interview Scheduling**. HR should be able to schedule interviews with assigned interviewer and internal owner.  
3. **Score and Notes Capture**. Practical score, interview score, HR notes, and interviewer notes should be stored separately.  
4. **Status Management**. Candidate status should move through Applied, Interview Scheduled, Interviewed, Hired, and Rejected.  
5. **Rejection Reason Tracking**. HR should be able to mark rejection reasons such as high expectation, not skilled, not responding, or custom.

### **C. Reminder and Follow Up Engine**

1. **Interview Reminder Flow**. The system should send reminders 1 day before, 2 hours before, and 5 minutes before.  
2. **Post Interview Reminder Flow**. The system should remind interviewer and HR 2 hours and 24 hours after interview completion.  
3. **Status Update Reminders**. HR should receive reminders after 48 hours and 96 hours if candidate status is not updated.  
4. **Future Candidate Tagging**. Candidates can be marked as Consider in Future for reuse later.  
5. **Status Change Notifications**. When HR updates candidate status, the system should notify relevant interviewers and Super Admin.

---

## **6\. Upcoming Joinee, Onboarding, Confirmation, and Exit**

This module manages the transition from hired candidate to active employee and later to exit.

### **A. Upcoming Joinee Workflow**

1. **Upcoming Joinee State**. Once a candidate is marked as hired, the system should move them into a separate upcoming joinee state.  
2. **Joining Setup Fields**. HR should fill joining date, salary, type, stipend or salary, probation period, and agreement duration.  
3. **Upcoming Joining List**. Upcoming joinees should appear in a separate list and not in employee list until joining date.  
4. **Department and Role Assignment**. HR should assign department, designation, and reporting manager before joining.  
5. **Auto Move on Joining Date**. The system should move the joinee to active employee list automatically on joining date.

### **B. Onboarding Checklist**

1. **Agreement Document Upload**. HR should upload signed or pending agreement documents in the onboarding record.  
2. **Employee Document Collection**. Required employee documents should be collected and tracked as complete or pending.  
3. **Account Creation Tracking**. Login details and internal system accounts should be marked complete or pending.  
4. **Employee Kit Tracking**. Laptop, ID card, SIM, and other joining kit items should be tracked properly.  
5. **Personal Form Completion**. The system should request and track whether the employee filled their profile details form.

### **C. Confirmation and Exit Workflow**

1. **Probation Review Tracking**. Employees nearing probation end should appear for manager and HR review.  
2. **Confirmation Decision Flow**. HR and manager should be able to confirm, extend, or hold confirmation with comments.  
3. **Exit Workflow**. Employees on notice period should move into an exit process with approvals and task tracking.  
4. **Offboarding Checklist**. Exit process should track asset return, account closure, document closure, and final handover.  
5. **Full and Final Readiness**. Exit cases should be pushed to payroll and finance for settlement once offboarding is complete.

---

## **7\. Employee Self Service and Manager Actions**

This module reduces manual dependency on HR and PM teams.

### **A. Employee Self Service**

1. **My Profile Access**. Employees should be able to view and update selected personal details with approval if required.  
2. **My Documents Access**. Employees should be able to view payslips, letters, agreements, and policy documents.  
3. **Leave and Attendance Actions**. Employees should be able to apply leave, view balances, and request attendance corrections.  
4. **Time Entry and Timesheet Access**. Employees should be able to log hours and submit their timesheets easily.  
5. **My Reviews and Training Access**. Employees should be able to complete self review, see scores, and open assigned training.

### **B. Manager Actions**

1. **Team Attendance Review**. Managers should see attendance, leave, and timing status of their team.  
2. **Leave and Time Approval**. Managers should approve leave, attendance corrections, and timesheets from one place.  
3. **Probation and Confirmation Actions**. Managers should complete probation reviews and give confirmation decisions.  
4. **Review and KRA Actions**. Managers should score team members and complete monthly review tasks.  
5. **Team Work Visibility**. Managers should see tasks, milestones, overload, and delivery issues of their direct reportees.

### **C. Shared Convenience Actions**

1. **Quick Approval Center**. Users with approval rights should have one place for all pending approvals.  
2. **Quick Reminders and Alerts**. Employees and managers should see their important pending actions prominently.  
3. **Personal Dashboard Actions**. The system should allow direct action from dashboard widgets without extra navigation.  
4. **Notification Inbox**. Important alerts, mentions, and reminders should appear in a clean in-app inbox.  
5. **Mobile Friendly Actions**. Common actions should be easy to perform from the mobile app as well.

---

## **8\. Attendance, Shift, Workday, and Leave Precision**

This module controls workday discipline and accurate leave calculations.

### **A. Attendance and Workday Control**

1. **Clock In and Clock Out**. Employees should be able to mark attendance with proper workday start and end.  
2. **Attendance Channel Support**. Attendance should work through web, mobile, GPS, geo-fencing, biometric, and kiosk where applicable.  
3. **Break and Shift Tracking**. The system should record breaks, shift timing, weekly offs, and night shift handling.  
4. **Attendance Correction Workflow**. Missing or wrong attendance should move through a correction and approval process.  
5. **Workday Data Capture**. System, IP address, and location should be stored while marking attendance.

### **B. Leave Calculation and Ledger**

1. **Accurate Leave Balance Calculation**. The system should calculate leaves correctly based on policy, joining date, and approvals.  
2. **Taken and Pending Leave View**. Employees and HR should clearly see total allocated, taken, pending, and available leaves.  
3. **Leave Type Wise Balances**. Leave should be shown by category such as sick, casual, earned, or internship leave.  
4. **Monthly Leave Ledger Snapshot**. Leave figures should be stored month wise for easy review and history.  
5. **Frozen Month Close Logic**. Closed month leave data should remain fixed and should not change unexpectedly later.

### **C. Leave Planning and Alerts**

1. **Holiday and Leave Calendar**. Employees and managers should see team leave, public holidays, and approved leave in calendar view.  
2. **Upcoming Leave Alerts**. HR and managers should get reminders for approved leaves in advance.  
3. **High Leave Usage Monitoring**. HR should be able to review unusual leave patterns or risk cases.  
4. **Comp Off and Encashment**. The system should support comp off earning, use, and leave encashment if policy allows.  
5. **Prorated Leave Support**. Joiners, leavers, and interns should get correct prorated leave allocation where needed.

---

## **9\. Payroll, Compliance, Reimbursements, Loans, and Tax**

This module manages salary processing and financial employee transactions.

### **A. Payroll Processing**

1. **Salary Structure Builder**. HR and finance should define earnings, deductions, and salary components flexibly.  
2. **Monthly Payroll Processing**. The system should process regular monthly salaries using attendance, leave, and payroll data.  
3. **Off Cycle Payroll**. Special runs for bonus, correction, arrears, or urgent payments should be supported.  
4. **Salary Revision Management**. Revision history, effective date, and revised salary structure should be tracked.  
5. **Payslip and Bank File Generation**. The system should generate payslips and payment files for bank processing.

### **B. Compliance and Tax Control**

1. **Statutory Compliance Support**. The system should support PF, ESIC, PT, TDS, LWF, and related compliance needs.  
2. **Investment Declaration Workflow**. Employees should declare tax savings and upload proofs through the system.  
3. **Tax Preview**. Employees should be able to see estimated tax impact before payroll closing.  
4. **Form and Report Generation**. The system should support Form 16 and payroll compliance reporting.  
5. **Payroll Blocker Identification**. Missing bank or statutory details should appear as blockers before payroll processing.

### **C. Employee Financial Requests**

1. **Expense Claim Submission**. Employees should submit reimbursement claims with category, amount, and proof.  
2. **Salary Advance Requests**. Employees should request salary advance through approval-based flow.  
3. **Employee Loan Workflow**. Internal employee loans should be requestable, approvable, and repayable by schedule.  
4. **Settlement Tracking**. Claims, advances, and deductions should connect with payroll and finance clearly.  
5. **Aging and Pending Reports**. HR and finance should track pending reimbursements, loans, and tax proofs easily.

---

## **10\. Performance, KRA, Points, Reviews, and Awards**

This module measures performance from HR and delivery angles.

### **A. KRA and Review Structure**

1. **KRA Category Setup**. HR should create categories and KRAs with name, description, weightage, criteria, and target.  
2. **KRA Assignment**. KRAs should be assignable to employees with team leader as default reviewer.  
3. **Monthly Review Cycle**. The review cycle should run monthly with due dates and reminders.  
4. **Self and Reviewer Scoring**. Employees and reviewers should give score with comments and reason for rating.  
5. **Weighted Final Score**. Final score should be based on averaged ratings and KRA weightage.

### **B. Points and Performance Score**

1. **Points Engine**. The system should maintain role based points from delivery, discipline, and feedback performance.  
2. **Timeline Based Score**. Faster, on time, and delayed completion should affect score accordingly.  
3. **Quality Based Score**. Reopened bugs, repeated bugs, and poor quality should reduce score.  
4. **Client Feedback Score**. Client feedback should contribute to member score based on role and project.  
5. **Future HRMS Score Contribution**. Attendance, training, review completion, and other HRMS actions can contribute later.

### **C. Leaderboard and Awards**

1. **Top Performers of Month**. The system should identify the best performers of the latest month automatically.  
2. **Consistent Performer Ranking**. Long term performance should create a consistent performer ranking.  
3. **Total Score Ranking**. The system should maintain cumulative score for yearly and long term recognition.  
4. **Auto Nominee Engine**. Nominees for monthly, quarterly, and yearly awards should be generated automatically.  
5. **Awards and Score History**. Users should be able to see past score trend, past awards, and performance progression.

---

## **11\. Learning, Training, Certifications, and Development**

This module manages structured employee growth.

### **A. Training Planning**

1. **Training Task List**. HR or lead should be able to assign learning items and expected completion time.  
2. **Auto Schedule Generation**. The system should create a basic timeline and training dates automatically.  
3. **Leave Aware Training Schedule**. If employee takes leave, the training plan should shift automatically.  
4. **Reportee Impact Option**. If schedule changes, the system should ask whether dependent timelines also need to move.  
5. **Role Based Learning Path**. Different departments and roles should get role-specific learning sequences.

### **B. Training Completion and Assessment**

1. **Task Based Completion**. Each training item should be markable as completed or pending.  
2. **Questions and Answers**. The system should support post-training questions and answers for understanding check.  
3. **Demo Based Completion**. Practical demo submission should be allowed where needed.  
4. **Assessment Tracking**. Assessment result and pass status should be stored in training history.  
5. **Completion History**. Employees and HR should see completed, pending, and overdue training items.

### **C. Learning Records and Certifications**

1. **Certification Tracking**. The system should maintain completed certifications and validity dates.  
2. **Expiry Reminders**. Certification expiry reminders should appear before due dates.  
3. **Onboarding Learning Journey**. New joiners should follow a structured onboarding learning path.  
4. **Department Training Reports**. HR and leads should review training completion by team and department.  
5. **Training Analytics**. Pending training, overdue training, and learning progress should be visible clearly.

---

## **12\. Employee Engagement, Helpdesk, Assets, and Administration**

This module covers employee experience and internal support.

### **A. Engagement and Communication**

1. **Announcements**. HR and management should publish important updates for the company.  
2. **Social Wall**. Employees should interact with company updates, celebrations, and recognition posts.  
3. **Polls and Surveys**. HR should run pulse checks, quick feedback, and engagement surveys.  
4. **Birthdays and Anniversary Notices**. The system should surface important employee events clearly.  
5. **Suggestion Box**. Employees should be able to share suggestions or concerns easily.

### **B. Internal Helpdesk**

1. **Helpdesk Categories**. HR, IT, Finance, Admin, and Facilities tickets should be supported.  
2. **Ticket Workflow**. Employees should raise, track, and comment on their internal requests.  
3. **SLA and Escalation**. Important tickets should move through SLA based reminders and escalation rules.  
4. **Internal Notes**. Support teams should have internal notes for case handling.  
5. **Helpdesk Analytics**. HR and admins should monitor ticket volume, delays, and common issues.

### **C. Assets and Administration**

1. **Asset Master**. Company assets like laptop, device, SIM, ID card, and license should be stored centrally.  
2. **Asset Assignment and Return**. Issue and return workflow should be tied to employee records.  
3. **Condition and Service History**. Asset condition and maintenance history should be trackable.  
4. **Admin Requests**. Employees should request administrative support items through the system.  
5. **Offboarding Recovery**. Asset return should be linked with exit workflow and marked complete before closure.

---

## **13\. Sales, Client Acquisition, and Business Tracking**

This module supports simple business development visibility in the unified system.

### **A. Lead and Client Activity**

1. **New Client Entry**. The system should allow quick entry of new client profiles.  
2. **Client Replies Tracking**. Sales teams should record meaningful replies and their current stage.  
3. **New Clients Acquired**. Converted clients should be tracked by month and source.  
4. **New Business Acquired**. Business value from new deals should be visible for leadership.  
5. **Sales Notes and Follow Ups**. Important sales comments and next steps should be recorded systematically.

### **B. Sales Summary and Analytics**

1. **Sales Dashboard**. The system should show new business count, active opportunities, and progress.  
2. **Monthly Acquisition Count**. New clients acquired by month should be tracked.  
3. **Business Value Tracking**. Total acquired value should be visible over time.  
4. **Opportunity Follow Up View**. Sales items needing action should be easy to review.  
5. **Conversion Trend**. Simple trend data should show how lead generation converts into clients.

### **C. Link with Projects**

1. **Client to Project Linkage**. Once acquired, clients should connect directly to project records.  
2. **Sales to Delivery Visibility**. Leadership should see which new business is moving into delivery.  
3. **Client History View**. One place should show both sales notes and ongoing project history.  
4. **Relationship Ownership**. Account owner should be visible for continuity.  
5. **Future CRM Expansion Readiness**. This module should be expandable later if deeper CRM is needed.

---

## **14\. Client and Account Management**

This module manages account-level client information for PMS use.

### **A. Client Profile and Contacts**

1. **Client Profile Creation**. Each client should have its own master profile.  
2. **Multiple Contact Persons**. One client should support multiple stakeholders and roles.  
3. **Communication Details**. Email, phone, timezone, and communication preference should be stored.  
4. **Client Category and Tags**. Clients should be classifiable by source, region, or business type.  
5. **NDA and Agreement Storage**. Commercial and legal files should stay linked to the client record.

### **B. Relationship and Account Ownership**

1. **Account Owner Assignment**. Each client should be assignable to a responsible internal owner.  
2. **Client Notes and History**. Important relationship notes should be stored in one place.  
3. **Client Status Tracking**. Client state such as active, inactive, support-only, or dormant should be visible.  
4. **Client Personality Notes**. Internal notes like urgent, calm, difficult, or open to suggestions should be possible.  
5. **Client Project History**. Full past and current projects should be accessible from client profile.

### **C. Client Linked Actions**

1. **Linked Project Visibility**. Client record should show active and completed projects.  
2. **Payment and Feedback Reference**. Project feedback and pending payments should connect back to account view.  
3. **Client Contact Reuse**. Contacts should be usable across projects and client app or portal access.  
4. **Client Access Rules**. Client users should get controlled visibility in portal or mobile app.  
5. **Branded Client Experience Readiness**. Premium clients should be supportable with branded access later.

---

## **15\. Project Portfolio and Executive Delivery Control**

This module gives leadership visibility into all active delivery work.

### **A. Portfolio Health**

1. **Master Portfolio Dashboard**. All active projects should be visible in one portfolio screen.  
2. **Project Health Status**. Projects should show On Track, At Risk, Delayed, On Hold, or Completed.  
3. **Overall Progress Percentage**. Each project should show completion progress at a glance.  
4. **Project Finish Forecast**. The system should estimate likely finish based on remaining effort and timeline.  
5. **High Risk Detection**. Projects with delay, no activity, or low quality should surface automatically.

### **B. Leadership Filters and Views**

1. **Client Wise Grouping**. Leadership should group projects by client easily.  
2. **PM Wise Grouping**. Projects should be viewable by responsible Project Manager.  
3. **Team Wise Grouping**. Projects should be filterable by active team allocation.  
4. **No Activity Projects**. Open projects with no activity in last two weeks should be highlighted.  
5. **No Build Projects**. Open projects with no build in last two weeks should also be highlighted.

### **C. Business and Delivery Linkage**

1. **Project Value Visibility**. Total project value, received amount, and pending amount should be shown.  
2. **Milestone Progress View**. Milestone completion should connect to project progress clearly.  
3. **Client Feedback Visibility**. Average client satisfaction should be visible at portfolio level.  
4. **Remaining Work Visibility**. Remaining hours and pending effort should be easy to understand.  
5. **Leadership Snapshot**. A clean weekly delivery summary should be available for management review.

---

## **16\. Project Setup, Scope, Budget, Payment, and Planning**

This module defines the project before execution begins.

### **A. Project Setup**

1. **Project Creation**. The system should store project name, code, description, and linked client.  
2. **Project Manager and Team Assignment**. Owner, PM, and core team should be mapped from the start.  
3. **Project Type Selection**. Fixed price, hourly, retainer, internal, support, and research types should be supported.  
4. **Technology and Platform Mapping**. Project platforms such as iOS, Android, API, Frontend, QA, and Design should be selectable.  
5. **Project Template Support**. New projects should be creatable from ready templates or past projects.

### **B. Scope and Commercial Planning**

1. **Total Project Price**. The total commercial value should be stored clearly.  
2. **Paid Amount and Pending Amount**. Received and pending values should be visible for project control.  
3. **Feature Count and Completion**. Total features and completed features percentage should be trackable.  
4. **Estimated Total Hours**. Initial total effort should be defined at project start.  
5. **Project Budget and Cost Visibility**. Internal budget and effort planning should help profitability monitoring.

### **C. Date and Change Control**

1. **Initial Planned Completion Date**. Every project should store the original committed finish date.  
2. **Updated Completion Date**. Changes should be allowed with reason capture.  
3. **Date Change History**. All changes to dates should remain in history with user and reason.  
4. **Optional Approval for Date Change**. PM or admin approval can be required before date changes become final.  
5. **Internal Notes and Archive**. Planning notes and old projects should remain archived but accessible.

---

## **17\. Platform Wise Hours Planning and Remaining Work Engine**

This module is one of the strongest delivery control parts of the system.

### **A. Planned Effort Structure**

1. **Initial Hours by Platform**. Each project should define initial hours for each platform.  
2. **Planned Hours by Platform**. Planned effort should be maintainable separately from original hours.  
3. **Change Hours Auto Calculation**. Extra hours for new feature and change requests should be tracked automatically.  
4. **Total Planned Hours**. Total project planned effort should be auto calculated.  
5. **Platform Wise Effort Visibility**. Each platform should show separate planned, spent, and remaining values.

### **B. Spent and Remaining Effort**

1. **Spent Hours for Features**. Feature work time should be tracked separately.  
2. **Spent Hours for Changes**. New changes should be measured separately for control.  
3. **Spent Hours for Bugs**. Bug fixing hours should also be tracked separately.  
4. **Total Spent Hours**. Total consumed effort should be visible at project and platform level.  
5. **Total Remaining Hours**. Remaining effort should be auto calculated at all levels.

### **C. Supported Platform Breakup**

1. **Design Hours**. Design effort should be tracked clearly.  
2. **iOS and Android Hours**. Native platform effort should remain visible separately.  
3. **Flutter Hours**. Cross platform mobile effort should be isolated properly.  
4. **Frontend and Backend Hours**. Web and API effort should be visible separately.  
5. **Admin Panel and QA Hours**. Support platforms and quality effort should also be shown separately.

---

## **18\. Milestone Management and Delivery Date Control**

This module is central for your milestone-first delivery model.

### **A. Milestone Structure**

1. **Milestone Creation**. PM should be able to create milestones under each project.  
2. **Milestone Owner and Platform**. Each milestone should have owner, linked platform, and description.  
3. **Initial and Updated Dates**. Milestones should have initial date, updated date, and tracked history.  
4. **Deliverable Linkage**. Expected milestone deliverables should be captured clearly.  
5. **Internal and Client Milestones**. Milestones can be hidden internally or shown to client where needed.

### **B. Milestone Progress Control**

1. **Milestone Progress Percentage**. Progress should be calculated from linked tasks, bugs, and build readiness.  
2. **Remaining Work and Hours**. Milestones should show pending tasks, bugs, and remaining effort.  
3. **Delay Alerts**. Delayed or risky milestones should surface automatically.  
4. **Date Change Reason Capture**. Every date change should require reason and history.  
5. **Weekly Milestone Review Popup**. PM should review due and delayed milestones weekly in one place.

### **C. Milestone Visibility and Views**

1. **All Milestones Master View**. One screen should list milestones across projects with filters.  
2. **Platform Wise Milestone Dates**. Milestones should be reviewable by platform and role.  
3. **Per Member Milestone View**. Each member’s milestones should be visible to PM and leads.  
4. **Calendar and Timeline Views**. Milestones should be visible in calendar and timeline formats.  
5. **Milestone Status Entry**. PM should mark milestones as On Track or Delay with reason and updated date.

---

## **19\. Task and Work Item Management**

This module controls day to day execution across projects and internal work.

### **A. Core Task Structure**

1. **Task and Subtask Management**. The system should support tasks, subtasks, and parent child relationships.  
2. **Rich Task Fields**. Title, description, assignee, dates, priority, status, type, platform, and tags should be available.  
3. **Estimated, Spent, and Remaining Time**. Every task should show expected and actual effort clearly.  
4. **Attachments and Comments**. Files, discussion, and mentions should stay with the task.  
5. **Created By and Activity Log**. Users should always know who created the task and what changed over time.

### **B. Task Types and Statuses**

1. **Custom Work Item Types**. Task, bug, new feature, change, meeting, training, support, interview, and internal work types should be supported.  
2. **Platform Classification**. Tasks should be assignable to iOS, Android, API, QA, Design, and other platforms.  
3. **Flexible Status Flow**. To Do, In Progress, Review, Done, QA Failed, On Hold, and dependency states should be supported.  
4. **Project Wise Type Visibility**. PM should decide which task types are visible in each project.  
5. **Project Wise Task Creation Rules**. Team members may or may not be allowed to create tasks depending on project settings.

### **C. Task Control and Views**

1. **Task Dependencies and Blockers**. Blocked by and blocking relationships should be easy to manage.  
2. **Bulk Actions**. PM and leads should update many items together where required.  
3. **Task Templates and Recurring Tasks**. Repetitive work should be accelerated through templates and recurring logic.  
4. **Task Filters and Grouping**. Grouping by status, milestone, member, platform, type, and date should be available.  
5. **Task Archive and History**. Old tasks should remain searchable without cluttering active views.

---

## **20\. Views, Filters, Quick Entry, and Easy Input**

This module makes the system practically usable every day.

### **A. Work Views**

1. **List View**. Users should see detailed rows for sorting, editing, and comparison.  
2. **Kanban View**. Work should be movable visually by status, member, milestone, platform, or priority.  
3. **Table, Calendar, Timeline, and Gantt Views**. Teams should choose the view that fits their work style.  
4. **Dashboard View**. Summary widgets should be available for quick monitoring.  
5. **My Items and Team Views**. Individuals and managers should switch easily to focused views.

### **B. Filtering and Saved Views**

1. **Quick Filters**. Filters like Overdue, Due Today, No Estimation, No Activity, and Delayed should be one click away.  
2. **Grouping Options**. Users should group records by project, milestone, status, platform, assignee, and more.  
3. **Saved Public and Private Views**. Users should save their own filters and teams should share common views.  
4. **Recently Created and Stale Work Filters**. New and inactive work should both be easy to identify.  
5. **Role Specific View Sets**. CEO, PM, Team Lead, HR, and Employee should each have focused views.

### **C. Quick Add and Inline Entry**

1. **Inline Add in List Views**. Users should add tasks, subtasks, time, and comments directly from list views.  
2. **Quick Add Popups**. Projects, milestones, bugs, builds, leave requests, and candidate entries should be creatable quickly.  
3. **Inline Editing**. Dates, status, assignee, and effort fields should be editable directly from list wherever safe.  
4. **Bulk Change Actions**. Status, assignee, milestone, and due date should support quick bulk updates.  
5. **Import with Estimation and Platform**. Task import should include platform and estimation fields from the start.

---

## **21\. Internal Work Management for All Departments**

This module allows the platform to manage more than just client project work.

### **A. Internal Workspaces**

1. **HR Work Management**. HR tasks and ongoing activities should be managed inside the same system.  
2. **BDE and Sales Work Management**. Proposal, follow up, and acquisition tasks should be tracked centrally.  
3. **SEO and Marketing Work Management**. Marketing teams should manage internal campaigns and work items here.  
4. **Operations and Admin Work Management**. Operational and office coordination work should also live in the same platform.  
5. **Office Activities Project**. Celebrations, internal meetings, and company events should be managed as internal work.

### **B. Internal Task Types**

1. **Training and Interview Tasks**. Learning and hiring support tasks should be treated like normal work items.  
2. **Team Improvement Tasks**. Process improvement tasks should be trackable by leads and management.  
3. **Support and Issue Tasks**. PC issues, server setup, and internal support should be logged clearly.  
4. **R and D Work Tagging**. Research effort should be trackable through a dedicated checkbox or type.  
5. **Internal Meeting Tasks**. Internal meetings should support agenda, summary, and collaborators.

### **C. Internal Control and Reporting**

1. **Internal Work Visibility**. Internal work should be visible without mixing it incorrectly with client delivery work.  
2. **Separate Reporting for Internal Work**. Management should know how much time goes into non-client work.  
3. **Department Wise Internal Views**. Each internal department should get focused dashboards and task boards.  
4. **Cross Functional Collaboration**. One team should easily assign work to another without leaving the system.  
5. **Internal Productivity Tracking**. Internal work should still support deadlines, effort, and performance visibility.

---

## **22\. Time Tracking, Timesheets, and Discipline Control**

This module connects attendance, task work, and delivery discipline.

### **A. Time Entry and Timesheets**

1. **Task Level Time Entry**. Employees should log hours directly against tasks.  
2. **Popup and List Based Time Entry**. Time should be addable from task popup and task list for speed.  
3. **Status Change While Adding Hours**. Users should be able to update task status during time logging.  
4. **Daily and Weekly Timesheets**. Employees should maintain timesheets in daily and weekly formats.  
5. **Timesheet Submission and Approval**. Timesheets should move through proper submission and approval flow.

### **B. Discipline and Time Quality**

1. **Mandatory or Optional Notes**. Time entry notes should be configurable as mandatory or optional.  
2. **Previous Day Incomplete Hours Popup**. The system should remind users when the previous day was not logged properly.  
3. **Minimum Expected Hours Check**. Companies should optionally set expected daily logged hour rules.  
4. **Hours Lock After Approval**. Approved time should not change without controlled process.  
5. **Yesterday and Today Work Visibility**. Users and managers should see recent work and missing updates quickly.

### **C. Time Based Exceptions and Alerts**

1. **Spent More Than Double Estimate**. PM and admin should be notified for large overrun cases.  
2. **Tasks Without Estimation**. Unestimated work should be visible clearly so delivery control remains accurate.  
3. **Attendance vs PMS Mismatch**. HR and managers should compare attendance hours with PMS logged hours.  
4. **Daily Timesheet Email Summary**. One summary of team hours should be available by email or dashboard.  
5. **Discipline Exception Reports**. Frequent missed entry, stale status, and repeated overruns should be reportable.

---

## **23\. Resource Allocation, Capacity, Utilization, and Free Date Forecast**

This module helps plan workload and future project allocation.

### **A. Team Capacity and Allocation**

1. **Project Wise Allocation**. Members should be assignable to multiple projects with controlled visibility.  
2. **Milestone Wise Allocation**. Resource planning should go deeper than project and include milestone level allocation.  
3. **Platform Wise Load**. Managers should know where iOS, Android, QA, and Design capacity sits.  
4. **Leave Aware Capacity**. Approved leave should automatically affect expected capacity.  
5. **Overload and Underutilization Detection**. The system should flag both extremes clearly.

### **B. Member Workload Visibility**

1. **Active Project Count**. Each member should show how many projects they currently handle.  
2. **Active Milestone Count**. Milestone load should be visible separately from project count.  
3. **Assigned, Completed, and Remaining Tasks**. Task count should give a simple workload picture.  
4. **Estimated, Spent, and Remaining Hours**. Effort visibility should support better decision making.  
5. **Expected Free Date Forecast**. The system should estimate when each member may become available.

### **C. Utilization and Management Insight**

1. **Billable and Non Billable Utilization**. Service companies should see utilization clearly.  
2. **Workload Heatmap**. Managers should view the full team in one capacity heatmap.  
3. **Upcoming Leave Impact**. Team leaves should show planning impact before dates are near.  
4. **Department Capacity View**. Leadership should understand free and busy capacity by department.  
5. **New Project Feasibility Support**. The system should help decide if the company can accept new work.

---

## **24\. Agile, Backlog, Sprint, Bug, Build, Release, QA, and Client Feedback**

This module supports software delivery quality and release control.

### **A. Agile and Sprint Management**

1. **Backlog Management**. Teams should maintain a prioritized backlog of upcoming work.  
2. **Epic and Feature Grouping**. Large work items should be grouped properly for planning.  
3. **Sprint Planning and Sprint Board**. Agile teams should work in sprint cycles when needed.  
4. **Story Points and Capacity**. Sprint commitment should support estimation and workload checks.  
5. **Sprint Closure and Carry Forward**. Incomplete work should move forward cleanly with history.

### **B. Bug and QA Control**

1. **Bug Tracking**. Bugs should store severity, priority, environment, build number, assignee, and status.  
2. **Reopened and Repeated Bug Tracking**. Quality issues should be visible clearly and affect scoring if enabled.  
3. **QA Sign Off and UAT Flow**. QA and client side validation should move through structured statuses.  
4. **Bug Aging and Quality Reports**. Management should know which bugs are old, critical, or repeated.  
5. **QA Effort Tracking**. QA spent time should remain measurable like feature work.

### **C. Build, Release, and Client Feedback**

1. **Build and Release Entry**. PM and QA should record planned builds, given builds, links, release notes, and status.  
2. **Build Analytics**. Total builds, crashes, repeated bugs, and QA effort should be visible over time.  
3. **Client Feedback Collection**. Clients should give feedback regularly, such as every two weeks, by role and project.  
4. **Build and Milestone Feedback**. Feedback should be allowed against builds, milestones, and UAT items.  
5. **Average Client Feedback Score**. Member wise and project wise average feedback should be visible and usable in points.

---

## **25\. Meetings, MOM, Collaboration, Client Portal, and Client Mobile App**

This module helps internal and external communication stay connected with delivery work.

### **A. Meetings and MOM**

1. **Client Meeting Entries**. Client meetings should store agenda, summary, participants, and linked project context.  
2. **Internal Meeting Entries**. Internal meetings should support collaborators, notes, and action items.  
3. **Searchable Meeting History**. MOM records should remain easy to search later.  
4. **Meeting Action Items**. Follow up tasks should be creatable from meeting records quickly.  
5. **Reminder Support**. Important meetings should trigger reminders and follow up prompts.

### **B. Client Portal**

1. **Client Project Dashboard**. Clients should see project progress, milestones, builds, and selected tasks.  
2. **Restricted Visibility Rules**. Only approved items should be visible to clients, never internal-only items.  
3. **Client Comments and Approvals**. Clients should review deliverables, give comments, and approve UAT where required.  
4. **Hide Sensitive Fields**. Fields like estimation time should be hidden from client view where needed.  
5. **Branded Client Experience**. Client portal should support branding and controlled user access.

### **C. Client Mobile App**

1. **Client Build Visibility**. All relevant builds should be available inside the mobile app.  
2. **Project Status Visibility**. Clients should see project progress and milestone status from the mobile app.  
3. **Feedback Submission**. Clients should be able to submit score and feedback easily from mobile.  
4. **Notifications and Updates**. Clients should receive alerts for new builds, approvals, and progress changes.  
5. **Future HRMS Points Integration Readiness**. The client side feedback should be ready to contribute to future points logic.

---

## **26\. Reports, Dashboards, Analytics, Automation, Notifications, AI, Documents, Integrations, Mobile, and Security**

This module brings together shared intelligence and operational control across the system.

### **A. Reports, Dashboards, and Analytics**

1. **Role Based Dashboards**. CEO, HR, PM, Team Lead, Employee, and Client should each get focused dashboards.  
2. **Operational Reports**. Attendance, leave, timesheets, tasks, bugs, builds, reviews, and approvals should all be reportable.  
3. **Leadership Analytics**. Headcount, project health, feedback, payments, and workforce capacity should be visible clearly.  
4. **Custom Reports and Saved Views**. Users should be able to create their own report combinations and saved screens.  
5. **Forecast and Trend Analysis**. Finish dates, utilization, review completion, and quality trends should support decisions.

### **B. Automation, Notifications, and AI**

1. **No Code Automation Builder**. Admins should be able to create trigger, condition, and action based rules.  
2. **Reminder and Escalation Engine**. Deadlines, approvals, interviews, reviews, and missing actions should trigger reminders.  
3. **Risk and Delay Notifications**. Estimated time changes, overruns, date changes, and quality issues should notify owners.  
4. **AI Assistance**. AI should support task writing, summary creation, report drafting, search, and risk prediction in future.  
5. **Unified Alert System**. HR alerts, PMS alerts, and personal action reminders should come through one notification framework.

### **C. Documents, Integrations, Mobile, and Security Controls**

1. **Document and Knowledge Base**. Employee documents, project documents, policies, SOPs, MOM, and links should live centrally.  
2. **Integrations and APIs**. The system should support REST APIs, webhooks, biometric, Git, calendar, accounting, messaging, and import flows.  
3. **Mobile Apps**. Employee, Manager, and Client mobile apps should support the most important daily actions and visibility.  
4. **Audit, Backup, and Compliance**. Data should remain protected through audit logs, encryption, backups, and access restrictions.  
5. **Enterprise Readiness**. Future scale should support stronger controls, better integrations, and advanced multi-company governance.

