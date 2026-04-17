# PMS-RISE: Complete System Documentation

> **Purpose:** This document captures every feature, workflow, business rule, and connection in the current PHP-based PMS (Project Management System) built on CodeIgniter 4. It serves as the definitive reference for rebuilding all functionality in the new Node.js-based unified system.

---

## Table of Contents

1. [System Overview](#1-system-overview)
2. [Architecture & Framework](#2-architecture--framework)
3. [Database Schema (95 Tables)](#3-database-schema-95-tables)
4. [Authentication & Authorization](#4-authentication--authorization)
5. [User & Role Management](#5-user--role-management)
6. [Project Management](#6-project-management)
7. [Task Management](#7-task-management)
8. [Time Tracking & Timesheets](#8-time-tracking--timesheets)
9. [Attendance & Clock In/Out](#9-attendance--clock-inout)
10. [Client Management](#10-client-management)
11. [Lead Management & Sales Pipeline](#11-lead-management--sales-pipeline)
12. [Invoice Management](#12-invoice-management)
13. [Estimate Management](#13-estimate-management)
14. [Proposal Management](#14-proposal-management)
15. [Contract Management](#15-contract-management)
16. [Order Management & Store](#16-order-management--store)
17. [Subscription Management](#17-subscription-management)
18. [Expense Management](#18-expense-management)
19. [Ticket/Support System](#19-ticketsupport-system)
20. [Leave Management](#20-leave-management)
21. [Team & HR Management](#21-team--hr-management)
22. [Messaging & Chat](#22-messaging--chat)
23. [Notifications System](#23-notifications-system)
24. [Calendar & Events](#24-calendar--events)
25. [File Management](#25-file-management)
26. [Notes System](#26-notes-system)
27. [To-Do (Personal)](#27-to-do-personal)
28. [Timeline / Social Feed](#28-timeline--social-feed)
29. [Announcements](#29-announcements)
30. [Reports & Analytics](#30-reports--analytics)
31. [Dashboard & Widgets](#31-dashboard--widgets)
32. [Automation Engine](#32-automation-engine)
33. [Cron Jobs & Recurring Operations](#33-cron-jobs--recurring-operations)
34. [Reminders System](#34-reminders-system)
35. [Custom Fields](#35-custom-fields)
36. [Labels & Tags](#36-labels--tags)
37. [Activity Logging & Audit Trail](#37-activity-logging--audit-trail)
38. [Search](#38-search)
39. [Settings & Configuration](#39-settings--configuration)
40. [Payment Gateway Integrations](#40-payment-gateway-integrations)
41. [Google Drive Integration](#41-google-drive-integration)
42. [Google Calendar Integration](#42-google-calendar-integration)
43. [Email Integration (IMAP)](#43-email-integration-imap)
44. [Real-Time Notifications (Pusher)](#44-real-time-notifications-pusher)
45. [Slack Integration](#45-slack-integration)
46. [PDF Generation](#46-pdf-generation)
47. [Excel/CSV Import](#47-excelcsv-import)
48. [Knowledge Base & Help](#48-knowledge-base--help)
49. [CMS Pages](#49-cms-pages)
50. [Plugin System](#50-plugin-system)
51. [PWA (Progressive Web App)](#51-pwa-progressive-web-app)
52. [API for Desktop Application](#52-api-for-desktop-application)
53. [Multi-Language (i18n)](#53-multi-language-i18n)
54. [Currency & Conversion](#54-currency--conversion)
55. [Security Features](#55-security-features)
56. [Email Templates](#56-email-templates)
57. [Routing System](#57-routing-system)
58. [Frontend Architecture](#58-frontend-architecture)
59. [File Storage Structure](#59-file-storage-structure)
60. [Key Business Logic Patterns](#60-key-business-logic-patterns)

---

## 1. System Overview

PMS-RISE is a comprehensive project management system used internally at the office. It covers:

- **Project & task management** with multiple views (list, kanban, gantt)
- **Financial management** (invoices, estimates, proposals, contracts, orders, subscriptions, expenses)
- **Client & lead management** with sales pipeline
- **HR functions** (attendance, leaves, team management)
- **Support ticketing** with email piping
- **Time tracking** with desktop app screenshot capture
- **Internal communication** (messaging, announcements, timeline)
- **Reporting & dashboards** with customizable widgets
- **Workflow automation** with condition-based triggers

---

## 2. Architecture & Framework

| Component | Technology |
|-----------|-----------|
| **Framework** | CodeIgniter 4 (PHP 8.1+) |
| **Database** | MySQL/MariaDB (MySQLi driver) |
| **Frontend** | Bootstrap 5, jQuery, SCSS |
| **Real-time** | Pusher (WebSocket notifications) |
| **PDF** | TCPDF library |
| **Email** | IMAP (ddeboer library), SMTP |
| **Payments** | Stripe, PayPal, Paytm |
| **File Storage** | Local filesystem + Google Drive |
| **Calendar** | FullCalendar.js + Google Calendar API |
| **Charts** | Chart.js |
| **Rich Text** | Summernote, TinyMCE |
| **Gantt** | Frappe Gantt |

### Controller Hierarchy

```
App_Controller (base)
  └── Security_Controller (auth + permissions)
        └── All feature controllers (Projects, Tasks, Invoices, etc.)

App_Controller (base)
  └── Api\Base_api (API key auth)
        └── Api\Tasks, Api\Time, Api\Screenshots

App_Controller (base)
  └── Signin, Signup, About, Forbidden (public pages)
```

### Model Pattern

All models extend `Crud_model` which provides:
- `ci_save(&$data, $id)` - Insert or update with automatic activity logging
- `get_one($id)` - Get single record
- `get_one_where($where)` - Get by condition
- `get_all($include_deleted)` - Get all (respects soft delete)
- `get_all_where($where, $limit, $offset, $sort_by)` - Filtered retrieval with pagination
- `update_where($data, $where)` - Conditional update
- `delete($id, $undo)` - Soft delete (sets `deleted=1`)
- `delete_permanently($id)` - Hard delete
- `init_activity_log(...)` - Initialize change tracking for the current operation
- `get_sales_total_meta(...)` - Calculate totals with tax and discount for financial documents
- `_get_clean_value()` - SQL injection prevention (blocks SQL functions like ASCII, SUBSTRING, UNION, etc.)
- `prepare_custom_field_query_string()` - Handle custom field bindings in queries

---

## 3. Database Schema (95 Tables)

### 3.1 User & Authentication

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `users` | All user accounts (staff, client, lead contacts) | id, email, password, first_name, last_name, user_type (staff/client), is_admin, role_id, client_id, status (active/inactive), image, language, message_checked_at, notification_checked_at, enable_web_notification, enable_email_notification, created_at, last_online, deleted |
| `roles` | Permission roles for staff | id, title, permissions (serialized array) |
| `ci_sessions` | Session storage | id, ip_address, timestamp, data |
| `verification` | Email/account verification tokens | id, user_id, code, type, created_at |
| `api_keys` | Desktop app API authentication | id, user_id, api_key (UNIQUE), key_name, last_used_at, created_at, expires_at, is_active |

### 3.2 Company & Team

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `company` | Internal company info | id, name, address, city, state, zip, country, phone, website, vat_number, logo |
| `team` | Team groupings | id, title, deleted |
| `team_member_job_info` | Employee job details | id, user_id, date_of_hire, salary, salary_term, job_title, department |
| `social_links` | Social media links for users | id, user_id, facebook, twitter, linkedin, etc. |

### 3.3 Client & Lead

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `clients` | Clients AND leads (dual purpose) | id, company_name, address, city, state, zip, country, phone, website, vat_number, currency, currency_symbol, is_lead (0=client, 1=lead), lead_status_id, lead_source_id, owner_id, created_by, created_date, client_migration_date, group_ids, labels, starred_by, sort, deleted |
| `client_groups` | Client categorization groups | id, title, deleted |
| `lead_status` | Lead pipeline statuses | id, title, color, sort |
| `lead_source` | How leads were acquired | id, title, sort |

### 3.4 Project Management

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `projects` | Project records | id, title, description, client_id, status_id (1:open, 2:completed, 3:hold, 4:cancelled), start_date, deadline, price, labels, starred_by, created_by, created_date, deleted |
| `project_members` | N:N project-user assignments | id, project_id, user_id, is_leader |
| `project_status` | Custom project statuses | id, title, color, sort |
| `project_settings` | Per-project config | id, project_id, setting_name, setting_value |
| `project_comments` | Project discussion | id, project_id, description, created_by, created_at, task_id, file_id, comment_id (for replies), deleted |
| `project_files` | Project attachments | id, project_id, file_name, file_id, description, file_size, created_at, uploaded_by, category_id, sort, deleted |
| `projects_history` | Project change audit | id, project_id, activity, created_by, created_at |
| `milestones` | Project milestones | id, project_id, title, description, due_date, deleted |

### 3.5 Task Management

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `tasks` | Task records (multi-context) | id, title, description, project_id, milestone_id, assigned_to, collaborators (CSV user IDs), status_id, priority_id, start_date, deadline, points, estimated_time, context (project/client/lead/ticket/invoice/estimate/contract/proposal/subscription/expense/order), sort, parent_task_id, blocking, blocked_by, recurring, repeat_every, repeat_type, no_of_cycles, no_of_cycles_completed, next_recurring_date, reminder_date, status_changed_at, created_by, created_date, labels, platform, task_type, deleted |
| `task_status` | Task status definitions | id, title, color, sort |
| `task_priority` | Task priority levels | id, title, color, sort |
| `checklist_items` | Task checklist items | id, title, task_id, is_checked, sort, deleted |
| `checklist_template` | Checklist templates | id, title, deleted |
| `checklist_groups` | Grouped checklists | id, title, checklist_template_id, deleted |

### 3.6 Time Tracking

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `project_time` | Time entries/timesheets | id, project_id, task_id, user_id, start_time (UTC), end_time (UTC), hours (manual entry), status (open/logged), note, deleted |
| `screenshots` | Desktop app screenshots | id, user_id, time_entry_id, task_id, project_id, file_name, file_path, file_size, captured_at, created_at, deleted |

### 3.7 Attendance & Leave

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `attendance` | Clock in/out records | id, user_id, in_time (UTC), out_time (UTC), status (incomplete/pending/approved/rejected), note, user_clockin_location_details (JSON), user_clockout_location_details (JSON), checked_by, deleted |
| `leave_applications` | Leave requests | id, applicant_id, leave_type_id, start_date, end_date, total_days, total_hours, status (pending/approved/rejected/cancelled), reason, checked_by, checked_at, created_at, deleted |
| `leave_types` | Leave type definitions | id, title, color, status (active/inactive), deleted |

### 3.8 Financial - Invoices

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `invoices` | Invoice records | id, client_id, project_id, bill_date, due_date, status (draft/not_paid/cancelled/credited), discount_amount, discount_amount_type (percentage/fixed_amount), discount_type (before_tax/after_tax), tax_id, tax_id2, tax_id3, note, labels, recurring, repeat_every, repeat_type, no_of_cycles, no_of_cycles_completed, next_recurring_date, recurring_invoice_id, main_invoice_id (for credit notes), type (invoice/credit_note), display_id, invoice_total, invoice_subtotal, discount_total, tax, tax2, tax3, currency, currency_symbol, created_by, deleted |
| `invoice_items` | Invoice line items | id, invoice_id, title, description, quantity, unit_type, rate, total, sort, deleted |
| `invoice_payments` | Payment records | id, invoice_id, payment_date, amount, payment_method_id, note, created_at, created_by, deleted |

### 3.9 Financial - Estimates

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `estimates` | Estimate/quotation records | id, client_id, project_id, estimate_date, valid_until, status (draft/sent/accepted/declined), discount_amount, discount_amount_type, discount_type, tax_id, tax_id2, note, accepted_by (signer user_id), created_by, display_id, deleted |
| `estimate_items` | Estimate line items | id, estimate_id, title, description, quantity, unit_type, rate, total, sort, deleted |
| `estimate_comments` | Estimate discussion | id, estimate_id, description, created_by, created_at, deleted |
| `estimate_forms` | Estimate request form config | id, title, fields (serialized), status, deleted |
| `estimate_requests` | Client estimate requests | id, client_id, form_id, form_data (serialized), status (new/processing/estimated/closed), assigned_to, created_at, deleted |

### 3.10 Financial - Proposals

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `proposals` | Proposal records | id, client_id, project_id, proposal_date, valid_until, status (draft/sent/accepted/declined/revised), content (rich text body), discount_amount, discount_amount_type, discount_type, tax_id, tax_id2, accepted_by, total_views, last_preview_seen, created_by, display_id, deleted |
| `proposal_items` | Proposal line items | id, proposal_id, title, description, quantity, unit_type, rate, total, sort, deleted |
| `proposal_comments` | Proposal discussion | id, proposal_id, description, created_by, created_at, deleted |
| `proposal_templates` | Proposal templates | id, title, content, deleted |

### 3.11 Financial - Contracts

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `contracts` | Contract records | id, client_id, project_id, contract_date, valid_until, status (draft/sent/accepted/declined), content (rich text body), discount_amount, discount_amount_type, discount_type, tax_id, tax_id2, accepted_by, staff_signed_by, created_by, display_id, deleted |
| `contract_items` | Contract line items | id, contract_id, title, description, quantity, unit_type, rate, total, sort, deleted |
| `contract_templates` | Contract templates | id, title, content, deleted |

### 3.12 Financial - Orders

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `orders` | Order records | id, client_id, project_id, order_date, status_id, discount_amount, discount_amount_type, tax_id, tax_id2, note, created_by, created_by_hash (for guest carts), display_id, deleted |
| `order_items` | Order line items | id, order_id (0 = cart/processing), title, description, quantity, unit_type, rate, total, sort, created_by, deleted |
| `order_status` | Order status definitions | id, title, color, sort |

### 3.13 Financial - Subscriptions

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `subscriptions` | Recurring subscription records | id, client_id, title, description, status (draft/active/future/past_due/cancelled), type ('app' for internal), bill_date, next_recurring_date, repeat_every, repeat_type (days/months/years), no_of_cycles, no_of_cycles_completed, tax_id, tax_id2, stripe_subscription_id, labels, cancelled_by, cancelled_at, created_by, display_id, deleted |
| `subscription_items` | Subscription line items | id, subscription_id, title, description, quantity, unit_type, rate, total, sort, deleted |

### 3.14 Financial - Expenses

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `expenses` | Expense records | id, title, description, amount, expense_date, category_id, project_id, user_id, client_id, tax_id, tax_id2, files, recurring, repeat_every, repeat_type, no_of_cycles, no_of_cycles_completed, next_recurring_date, created_at, created_by, deleted |
| `expense_categories` | Expense categorization | id, title, deleted |

### 3.15 Financial - Common

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `items` | Product/service catalog | id, title, description, unit_type, rate, category_id, show_in_client_portal, files, deleted |
| `item_categories` | Item categorization | id, title, deleted |
| `taxes` | Tax rate definitions | id, title, percentage, stripe_tax_id, deleted |
| `payment_methods` | Payment method config | id, title, type (online/offline), description, settings (serialized - API keys etc.), available_on_invoice, online_payable, minimum_payment_amount, deleted |

### 3.16 Support & Tickets

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `tickets` | Support ticket records | id, title, client_id, project_id, task_id, ticket_type_id, assigned_to, requested_by (user_id), creator_email, creator_name, status (new/open/client_replied/closed), labels, last_activity_at, created_at, deleted |
| `ticket_comments` | Ticket replies/discussion | id, ticket_id, description, created_by, created_at, files, deleted |
| `ticket_types` | Ticket categories | id, title, deleted |
| `ticket_templates` | Ticket templates | id, title, description, ticket_type_id, deleted |

### 3.17 Communication

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `messages` | Internal messaging threads | id, subject, message, from_user_id, to_user_id, message_id (0=parent, >0=reply to parent), created_at, files, status (unread/read), read_by (CSV), deleted_by_users (CSV), deleted |
| `announcements` | Company-wide announcements | id, title, description, start_date, end_date, share_with, created_by, created_at, read_by (CSV), deleted |
| `notifications` | System notifications | id, user_id, description, event, notify_to, notification_id (related entity), created_at, read_by (CSV), deleted |
| `notification_settings` | Per-event notification config | id, event, enable_email, enable_web, enable_slack, notify_to_terms (CSV of recipient types) |

### 3.18 Calendar & Events

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `events` | Calendar events AND reminders | id, title, description, start_date, end_date, type (event/reminder), color, location, labels, share_with (all/all_contacts/member:ID/team:ID/contact:ID), recurring, repeat_every, repeat_type (days/weeks/months/years), no_of_cycles, no_of_cycles_completed, next_recurring_date, next_recurring_time, confirmed_by (CSV), rejected_by (CSV), created_by, google_event_id, editable_google_event, client_id, project_id, task_id, ticket_id, deleted |

### 3.19 Files & Documents

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `general_files` | General file records | id, file_name, file_id, description, file_size, created_at, uploaded_by, context, context_id, sort, deleted |
| `folders` | Folder hierarchy | id, name, parent_id, context, context_id, created_by, created_at, deleted |
| `file_category` | File categories | id, title, deleted |

### 3.20 Notes & Knowledge Base

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `notes` | User/entity notes | id, title, description, labels, created_by, created_at, deleted |
| `note_category` | Note categorization | id, title, deleted |
| `help_articles` | Knowledge base articles | id, title, description, category_id, sort, status, created_by, created_at, deleted |
| `help_categories` | KB categories | id, title, description, sort, deleted |
| `article_helpful_status` | Article rating | id, article_id, user_id, is_helpful, created_at |

### 3.21 Other

| Table | Purpose | Key Fields |
|-------|---------|-----------|
| `to_do` | Personal to-do items | id, title, description, status (to_do/done), labels, created_by, start_date, deadline, sort, deleted |
| `posts` | Timeline/social posts | id, description, share_with, created_by, created_at, files, deleted |
| `likes` | Comment/content likes | id, user_id, comment_id, post_id, created_at |
| `pin_comments` | Pinned comments | id, user_id, comment_id |
| `labels` | Tags for entities | id, title, context (event/invoice/note/project/task/ticket/to_do/subscription/client), color, user_id |
| `activity_logs` | Audit trail | id, action (created/updated/deleted), log_type, log_type_id, log_for, log_for_id, changes (serialized), created_by, created_at, deleted |
| `automation_settings` | Automation rules | id, title, event_name, conditions (serialized), actions (serialized), related_to, status (active/inactive), sort, created_by, deleted |
| `event_tracker` | Notification read tracking | id, event, user_id, context, context_id, created_at |
| `reminder_settings` | Reminder configuration | id, title, context, context_id, frequency, next_reminder_date, user_id, deleted |
| `reminder_logs` | Reminder execution log | id, reminder_setting_id, sent_at |
| `email_templates` | Email templates | id, template_name, email_subject, default_message, custom_message, event, deleted |
| `custom_fields` | Dynamic field definitions | id, title, placeholder, field_type, related_to, required, show_in_table, show_in_invoice, options (for dropdowns), sort, deleted |
| `custom_field_values` | Dynamic field values | id, custom_field_id, related_to_type, related_to_id, value |
| `custom_widgets` | Dashboard custom widgets | id, title, content, widget_type, sort, user_id, dashboard_id, deleted |
| `dashboards` | User dashboard config | id, title, user_id, color, is_default, sort, deleted |
| `pages` | CMS pages | id, title, slug, content, status, internal_use_only, created_at, deleted |
| `settings` | Key-value settings store | id, setting_name, setting_value, type (app/user), deleted |
| `paypal_ipn` | PayPal webhook records | id, transaction_id, data (serialized), created_at |
| `stripe_ipn` | Stripe webhook records | id, event_id, data (serialized), created_at |

---

## 4. Authentication & Authorization

### 4.1 Web Authentication (Session-Based)

**Login Flow:**
1. User navigates to `/signin`
2. Submits email + password
3. `Users_model::authenticate($email, $password)` validates credentials
4. Supports both **bcrypt** (60 chars) and **legacy MD5** password hashing
5. On success, session is created with `user_id`
6. User redirected to dashboard or original requested URL (via `?redirect=` param)
7. `Security_Controller` constructor checks session on every request, redirects to signin if not logged in

**Logout Flow:**
1. `Users_model::sign_out()` destroys session
2. Redirects to signin page

**User Types:**
- `staff` - Internal team members (with role-based permissions)
- `client` - External client contacts (with client-level permissions)
- `lead` - Lead contacts (limited access)

### 4.2 API Authentication (Key-Based)

**Login Flow:**
1. Desktop app sends `POST /api/v1/auth/login` with email + password
2. System authenticates user, generates or retrieves API key
3. Returns API key + user details (id, name, email, avatar, user_type, is_admin)
4. App stores API key securely

**Subsequent Requests:**
1. Include `X-API-Key: {key}` header OR `Authorization: Bearer {key}` header
2. `Base_api::validate_api_key()` extracts key from headers
3. Validates against `api_keys` table (checks is_active, expiration)
4. Loads user context (`$this->api_user_id`, `$this->api_user`)

**Key Features:**
- Keys can have names/descriptions
- Keys can expire (`expires_at` field, NULL = never expires)
- `last_used_at` tracks usage
- Keys can be deactivated without deletion
- Cascade delete when user is deleted

### 4.3 Permission System (RBAC)

**Permission Hierarchy:**
1. **Admin** - Full access to everything (`is_admin=1`)
2. **Settings Admin** - Can manage all settings (`can_manage_all_kinds_of_settings` permission)
3. **Role-based** - Permissions serialized in `roles.permissions`
4. **Module-level** - Each module has access control

**Access Types per Module:**
- `all` - Full access (same as admin for that module)
- `specific` - Access to specific items/groups
- `own` - Access only to self-created items
- `read_only` - View-only access
- `assigned_only` - Access only to assigned items
- `own_project_members` - Access to own project team's items
- `own_project_members_excluding_own` - Access to project team excluding self

**Module Permission Keys:**
| Module | Permission Key | Specific Access |
|--------|---------------|-----------------|
| Projects | `can_manage_all_projects`, `can_create_projects`, `can_edit_projects`, `can_edit_only_own_created_projects` | Project membership |
| Tasks | `show_assigned_tasks_only` | Assigned/collaborated |
| Clients | `client` (all/own/read_only/specific) | Client groups |
| Leads | `lead` (all/own) | Owner-based |
| Tickets | `ticket` (all/specific/assigned_only) | Ticket types |
| Invoices | `invoice` (all/read_only) | - |
| Estimates | `estimate` (all/own) | Creator-based |
| Expenses | `expense` | - |
| Subscriptions | `subscription` (all/read_only) | - |
| Attendance | `attendance` (all/specific) | Specific members |
| Leave | `leave` (all/specific) | Specific members |
| Timesheet | `timesheet_manage_permission` (all/own/specific/own_project_members) | Members |
| Messages | `message_permission` (all/no/specific) | Members |
| Timeline | `timeline_permission` (all/specific) | Members |
| Team Members | `hide_team_members_list`, `team_member_update_permission`, `team_members_note_manage_permission` | - |
| Roles | `can_manage_user_role_and_permissions` | - |
| Settings | `can_manage_all_kinds_of_settings` | - |

**Client Permissions (separate system):**
- Controlled via `client_permissions` field and settings
- Settings: `client_can_create_projects`, `client_can_edit_projects`, `client_can_create_tasks`, `client_can_view_tasks`, `client_can_view_timesheet`, `client_can_view_milestones`, `client_can_view_gantt`, `client_can_login`, `client_can_access_store`
- Client contact permissions can be set per-contact
- Client message settings: `client_message_users` (CSV of staff IDs), `client_message_own_contacts`

**Permission Enforcement Methods:**
- `access_only_admin()` - Admin only
- `access_only_admin_or_settings_admin()` - Admin or settings admin
- `access_only_team_members()` - Staff only
- `access_only_clients()` - Client users only
- `access_only_allowed_members()` - Members with current module permission
- `access_only_allowed_members_or_client_contact($client_id)` - Members or same-client contact
- `access_only_team_members_or_client_contact($client_id)` - Staff or same-client contact
- `check_module_availability($module_name)` - Check if module is enabled in settings
- `can_create_projects()`, `can_edit_projects($project_id)`, `can_manage_all_projects()`
- `can_view_team_members_list()`
- `can_edit_clients($client_id)`, `can_view_clients($client_id)`
- `can_view_invoices($client_id)`, `can_edit_invoices()`
- `can_access_expenses()`
- `can_access_tickets($ticket_id)`
- `can_access_this_lead($lead_id)`
- `can_access_this_estimate($estimate_id)`
- `can_view_subscriptions($client_id)`, `can_edit_subscriptions($subscription_id)`
- `can_view_timesheet($project_id)`

---

## 5. User & Role Management

### 5.1 User Fields
- Basic info: first_name, last_name, email, phone, password, image (avatar)
- Type: user_type (staff/client), is_admin
- Association: role_id, client_id (for client contacts)
- Preferences: language, enable_web_notification, enable_email_notification
- Status: status (active/inactive), deleted (soft delete)
- Tracking: created_at, last_online, message_checked_at, notification_checked_at

### 5.2 Staff Member Features
- **Profile:** General info, avatar (200x200 required), social links
- **Job Info:** date_of_hire, salary, salary_term, job_title, department (stored in `team_member_job_info`)
- **Team Assignment:** Can belong to teams
- **Preferences:** Language, notification settings, keyboard shortcuts
- **Files:** Personal file storage
- **Notes:** Admin/permitted users can add notes about team members

### 5.3 Client Contacts
- Linked to a client via `client_id`
- One contact is marked as **primary contact** (shown on client detail)
- Can have separate login credentials
- Client login can be globally disabled via settings
- Email uniqueness enforced per `client_id`

### 5.4 Role Management
- Admin creates roles with granular permissions
- Roles assigned to staff members via `role_id`
- Permissions stored as serialized PHP array in `roles.permissions`
- Role management restricted to admin or users with `can_manage_user_role_and_permissions`

### 5.5 Profile Image
- Must be exactly 200x200 pixels
- Cropping tool provided (cropbox.js)
- Stored in `/files/profile_images/`
- Default avatar: `assets/images/avatar.jpg`

---

## 6. Project Management

### 6.1 Project CRUD
- **Create:** title, description, client_id, start_date, deadline, price, status_id, labels, members
- **Edit:** All fields editable (with permission check per field)
- **Delete:** Soft delete + cascade deletes all tasks, milestones, files, comments, activity logs, notifications
- **Clone:** Duplicate project with all settings, optionally clone tasks/milestones/members

### 6.2 Project Statuses
- Default statuses: Open (1), Completed (2), Hold (3), Cancelled (4)
- Custom statuses with colors via `project_status` table
- Status change tracked in activity logs

### 6.3 Project Members
- N:N relationship via `project_members` table
- Members can be leaders (`is_leader` flag)
- Non-admin users can only see projects they're members of (unless `can_manage_all_projects`)
- Client contacts can see projects assigned to their client

### 6.4 Project Progress
- Calculated from task completion: `completed_points / total_points * 100`
- Points come from `tasks.points` field
- Displayed as progress bar and pie chart

### 6.5 Project Views
- **List View:** DataTable with sorting, filtering, search
- **Detail View:** Tabbed interface with: Overview, Members, Tasks, Files, Comments, Milestones, Gantt, Timesheets, History, Invoices, Estimates, Proposals, Contracts
- **Gantt Chart:** Frappe Gantt showing tasks with dependencies, milestones, dates

### 6.6 Project Features
- **Star/Favorite:** Users can star projects (stored as `:user_id:` in `starred_by` CSV field)
- **Labels:** Tag projects with labels from the `labels` table (context='project')
- **Custom Fields:** Dynamic fields configurable per project
- **Project Settings:** Per-project overrides (task settings, notification preferences)
- **Milestones:** Title, description, due_date linked to project
- **Files:** Upload with categories, optional Google Drive storage
- **Comments:** Discussion with replies, likes, pin functionality
- **Activity History:** Full audit trail of all changes

### 6.7 Project Permissions
- `can_manage_all_projects` - Full access to all projects
- `can_create_projects` - Can create new projects
- `can_edit_projects` - Can edit any project
- `can_edit_only_own_created_projects` - Can edit only self-created
- `do_not_show_projects` - Hide projects module entirely
- Project members have access to their project only
- Client contacts see projects assigned to their client
- Client settings: `client_can_create_projects`, `client_can_edit_projects`

### 6.8 Excel Import
- Bulk import projects from Excel/CSV
- Header validation against expected columns
- Custom field columns supported
- Error reporting per row

---

## 7. Task Management

### 7.1 Task CRUD
- **Create:** title, description, project_id, assigned_to, collaborators, status_id, priority_id, start_date, deadline, points, estimated_time, milestone_id, labels, platform, task_type
- **Edit:** All fields editable with permission check
- **Delete:** Soft delete + cascade deletes comments, checklists, subtasks

### 7.2 Multi-Context Tasks
Tasks can belong to multiple entity types via the `context` field:
- `project` - Project tasks (primary use)
- `client` - Client-related tasks
- `lead` - Lead follow-up tasks
- `ticket` - Ticket resolution tasks
- `invoice` - Invoice follow-up tasks
- `estimate` - Estimate-related tasks
- `contract` - Contract tasks
- `proposal` - Proposal tasks
- `subscription` - Subscription tasks
- `expense` - Expense-related tasks
- `order` - Order fulfillment tasks

Each context has a `context_id` pointing to the parent entity.

### 7.3 Task Platforms (iRoid-specific)
Custom platform field values:
- iOS, Android, Flutter, API, Admin panel, Frontend, Designs
- SEO, QA, HR, BDE, PM
- iRoid work, iRoid celebration

### 7.4 Task Types (iRoid-specific)
Custom task type values:
- Task, iRoid Bug, Bug, New Change, New Feature
- Client Meeting, Internal Meeting, Support
- Project estimation, Interview, Team Improvement, Training
- TL - Team meeting, TL - Team Support
- Office Celebration, iRoid Meeting, PC issues, Server setup

### 7.5 Task Views
- **List View:** DataTable with extensive filters (status, priority, assignee, project, milestone, platform, task_type, estimation time ranges, labels, custom fields)
- **Kanban Board:** Drag-and-drop columns by status, sortable within columns (Sortable.js)
- **Detail View:** Full task info with checklist, comments, subtasks, timer, timesheet
- **Quick Filters:** recently_updated, recently_commented, mentioned_me, recurring_tasks

### 7.6 Task Features
- **Subtasks:** Self-referencing via `parent_task_id`
- **Dependencies:** `blocking` and `blocked_by` fields for task dependency tracking
- **Checklists:** Checklist items with check/uncheck, sortable, templates
- **Comments:** Discussion within tasks (stored in `project_comments` with task_id)
- **Timer:** Start/stop time tracking directly on tasks
- **Assigned To:** Single assignee via `assigned_to`
- **Collaborators:** Multiple users via CSV `collaborators` field (uses FIND_IN_SET for queries)
- **Labels:** Tagging system (context='task')
- **Custom Fields:** Dynamic fields per task
- **Estimated Time:** Expected hours for the task
- **Points:** Story points for progress calculation
- **Batch Update:** Bulk update status, assignee, priority for multiple tasks

### 7.7 Recurring Tasks
- `recurring=1` enables recurrence
- `repeat_every` + `repeat_type` (days/weeks/months/years) define interval
- `no_of_cycles` = total repetitions (0 = unlimited)
- `no_of_cycles_completed` tracks completed cycles
- `next_recurring_date` calculated after each renewal
- Cron job creates new tasks from templates on schedule
- New task copies: title, description, project, assignee, collaborators, priority, labels, milestone

### 7.8 Task Permissions
- `show_assigned_tasks_only` - User only sees assigned/collaborated tasks
- Project members see project tasks
- Client contacts can see tasks if `client_can_view_tasks` is enabled
- Client contacts can create tasks if `client_can_create_tasks` is enabled

---

## 8. Time Tracking & Timesheets

### 8.1 Timer System
- **Start Timer:** Creates record in `project_time` with status='open', start_time=current UTC
- **Stop Timer:** Updates record with status='logged', end_time=current UTC
- **Rule:** Only one open timer per user at a time
- **Manual Entry:** Can enter `hours` directly without start/end times
- **Note:** Optional description for time entries

### 8.2 Timer UI
- Timer displayed in project view and task view
- Topbar shows active timer with elapsed time
- Open timers listed on project detail page
- Clock-in widget in topbar

### 8.3 Timesheet Queries
- Filter by: project_id, user_id, task_id, client_id, status, date range, platform, task_type
- **Timezone Handling:** All times stored as UTC, converted to local using `ADDTIME(time, offset)` in queries
- **Duration Calculation:** `TIMEDIFF(end_time, start_time)` + manual `hours` field
- **Summary Modes:** Group by member, task, or project

### 8.4 Timesheet Reports
- Employee-wise: Total hours per team member
- Task-wise: Total hours per task
- Type-wise: Hours by platform/task_type
- Project-wise: Time spent per project
- Daily breakdown: Hours per day
- Weekly breakdown: `get_user_wise_weekly_time_spent()`

### 8.5 Timesheet Permissions
- `timesheet_manage_permission` controls access:
  - `all` - Manage all timesheets
  - `own` - Only own timesheets
  - `specific` - Specific team members' timesheets
  - `own_project_members` - Project team's timesheets
  - `own_project_members_excluding_own` - Same but excluding self
- Client can view timesheets if `client_can_view_timesheet` is enabled

---

## 9. Attendance & Clock In/Out

### 9.1 Clock In/Out Flow
1. User clicks "Clock In" button
2. System creates attendance record: status='incomplete', in_time=now(UTC)
3. Captures location details: IP, user agent, referer, language, host (stored as JSON)
4. User works...
5. User clicks "Clock Out"
6. System updates record: status='pending', out_time=now(UTC), captures out location details
7. Manager can approve/reject attendance

### 9.2 Attendance Statuses
- `incomplete` - Currently clocked in (no out_time yet)
- `pending` - Clocked out, awaiting approval
- `approved` - Approved by manager
- `rejected` - Rejected by manager

### 9.3 Attendance Views
- **Clock Widget:** Shows current clock-in status in topbar
- **Summary View:** Daily breakdown with total hours
- **Detailed Summary:** Per-user attendance records
- **Custom Range:** Date range filter for reports
- **Members Clocked In:** Real-time view of who's currently working

### 9.4 Attendance Calculations
- Total duration: `SUM(TIMEDIFF(out_time, in_time))`
- Today's hours: Sum of all completed sessions for today
- Missing entries alert: Detects days without attendance records
- Last working day: Looks back up to 7 days, skips weekends

### 9.5 Attendance Widgets
- Clock in/out count
- Total time widget
- Members clocked in/out lists
- Timecard statistics chart

### 9.6 Attendance Permissions
- `attendance` permission (all/specific members)
- Manual entry allowed by permitted users
- Self-clock only for regular staff

---

## 10. Client Management

### 10.1 Client CRUD
- **Create:** company_name, address, city, state, zip, country, phone, website, vat_number, currency, currency_symbol, group_ids, labels, owner_id
- **Edit:** All fields editable (currency only if no transactions exist)
- **Delete:** Cascade deletes all contacts (users), general files, and file storage

### 10.2 Client Features
- **Contacts:** Multiple user accounts linked to client via `users.client_id`
- **Primary Contact:** One contact designated as primary (phone shown on client list)
- **Groups:** Categorize clients via `client_groups` (CSV in `group_ids`)
- **Labels:** Tag clients (context='client')
- **Star/Favorite:** Users can star clients (format `:user_id:` in `starred_by`)
- **Custom Fields:** Dynamic fields per client
- **Currency:** Each client has own currency + symbol

### 10.3 Client Portal
Client contacts (when logged in) can access:
- Their projects, tasks
- Invoices, estimates, proposals, contracts, orders, subscriptions
- Payment history
- Files
- Tickets
- Messages (if `client_message_users` configured)

### 10.4 Client Quick Filters
- has_open_projects, has_completed_projects, has_hold_projects, has_canceled_projects
- has_unpaid_invoices, has_overdue_invoices, has_partially_paid_invoices
- has_open_estimates, has_accepted_estimates
- has_new_estimate_requests, has_estimate_requests_in_progress
- has_open_tickets, has_new_orders
- has_open_proposals, has_accepted_proposals, has_rejected_proposals

### 10.5 Client Permissions
- `client` permission: all, own, read_only, specific (by client groups)
- `own` = created_by or owner_id matches current user
- `specific` = client's group_ids intersects with allowed groups
- Client contact access controlled via client_permissions field

### 10.6 Excel Import
- Bulk import clients from Excel/CSV
- Maps columns to client fields
- Supports custom field columns
- Validates required fields and data types

---

## 11. Lead Management & Sales Pipeline

### 11.1 Lead vs. Client
- Leads are stored in the **same `clients` table** with `is_lead=1`
- Conversion: Change `is_lead` from 1 to 0, set `client_migration_date`
- After conversion, all lead data remains, just reclassified as client

### 11.2 Lead Fields
- All client fields PLUS: lead_status_id, lead_source_id, owner_id
- Lead-specific statuses from `lead_status` table (with colors, sort order)
- Lead sources from `lead_source` table

### 11.3 Lead Pipeline (Kanban)
- Kanban board view grouped by lead_status_id
- Drag-and-drop between status columns
- Each card shows: company_name, contacts count, events, notes, estimates, files, estimate_requests counts
- Sortable within columns via `sort` field

### 11.4 Lead Features
- **Contacts:** Multiple contacts per lead (same as clients)
- **Events:** Calendar events linked to lead
- **Notes:** Notes linked to lead
- **Estimates:** Can create estimates for leads
- **Estimate Requests:** Leads can submit estimate requests
- **Proposals:** Create proposals for leads
- **Contracts:** Create contracts for leads
- **Files:** File attachments
- **Tasks:** Lead follow-up tasks (context='lead')
- **Tickets:** Support tickets for leads
- **Custom Fields:** Dynamic fields per lead (separate from client custom fields)
- **Batch Update:** Bulk update lead status/owner
- **Excel Import:** Bulk import leads

### 11.5 Lead Conversion
- Manual conversion from lead to client
- Sets `is_lead=0`, records `client_migration_date`
- All associated data (contacts, files, events, notes) carries over
- Conversion analytics: by date, owner, source

### 11.6 Lead Statistics & Reports
- Status distribution breakdown
- Conversion metrics (leads converted to clients)
- Team member performance (leads per owner)
- Source effectiveness analysis

### 11.7 Lead Permissions
- `lead` permission: all, own
- `own` = owner_id matches current user
- `show_own_leads_only_user_id()` enforces owner-based filtering

---

## 12. Invoice Management

### 12.1 Invoice CRUD
- **Create:** client_id, project_id, bill_date, due_date, note, labels, items, discount, taxes
- **Edit:** Editable until locked (if `enable_invoice_lock_state` setting is on, only draft invoices editable)
- **Delete:** Soft delete
- **Clone:** From estimate, contract, proposal, order, or another invoice

### 12.2 Invoice Numbering
- `display_id` = user-facing invoice number
- Auto-increment starting value configurable
- Prefix/suffix configurable via settings

### 12.3 Invoice Statuses
- `draft` - Not yet sent
- `not_paid` - Sent but unpaid
- `partially_paid` - Some payment received (calculated from payments sum)
- `fully_paid` - Full amount received
- `overdue` - Past due_date and not fully paid (calculated, not stored)
- `cancelled` - Cancelled
- `credited` - Credit note applied

### 12.4 Invoice Items (Line Items)
- title, description, quantity, unit_type, rate, total, sort
- Items can come from catalog (`items` table) with autocomplete suggestions
- Sortable via drag-and-drop
- Adding/removing items auto-recalculates invoice total

### 12.5 Tax Calculation (3-Level)
Invoice supports up to **3 independent tax levels**:
1. `tax_id` → `taxes.percentage` → applied to taxable items
2. `tax_id2` → second tax percentage
3. `tax_id3` → third tax percentage

**Discount + Tax Logic:**
- Discount type: `percentage` or `fixed_amount`
- Discount timing: `before_tax` or `after_tax`
- **Before tax:** Discount applied to subtotal, then tax calculated on discounted amount
- **After tax:** Tax calculated on subtotal, then discount applied to (subtotal + tax)

**Calculation:**
```
subtotal = SUM(item.total)
if discount_type == before_tax:
    taxable_amount = subtotal - discount
    tax = taxable_amount * tax_percentage
    total = taxable_amount + tax
if discount_type == after_tax:
    tax = subtotal * tax_percentage
    total = subtotal + tax - discount
```

### 12.6 Payments
- Multiple payments per invoice
- Each payment: amount, payment_date, payment_method_id, note
- Payment status auto-calculated:
  - `fully_paid` if payments sum >= invoice_total (with tolerance `get_paid_status_tolarance()` for rounding)
  - `partially_paid` if 0 < payments sum < invoice_total
  - `not_paid` if no payments
- Payment methods: online (Stripe, PayPal, Paytm) and offline (cash, check, bank transfer)

### 12.7 Credit Notes
- Create credit note referencing main invoice (`main_invoice_id`)
- Credit note has `type='credit_note'`
- Linked to original invoice for tracking

### 12.8 Recurring Invoices
- `recurring=1` enables auto-generation
- `repeat_every` + `repeat_type` define interval
- `no_of_cycles` = total generations (0 = unlimited)
- `recurring_invoice_id` links generated invoices to template
- Cron job creates new invoices on `next_recurring_date`
- New invoice copies: client, project, items, taxes, discount settings

### 12.9 Invoice Documents
- **Preview:** In-app invoice preview with 3 header styles
- **PDF:** TCPDF-generated PDF with company logo, bill from/to sections
- **Print:** Print-friendly HTML version
- **Send:** Email invoice to client with customizable message

### 12.10 Invoice Reminders (Cron)
- Pre-due-date reminders (configurable days before)
- Overdue reminders (configurable days after)
- Recurring invoice creation reminders
- All via cron job processing

### 12.11 Invoice Reports
- Summary by status
- Monthly breakdown
- Yearly breakdown
- Client-wise payment summary
- Yearly payments chart (Chart.js)
- Currency-based aggregation

### 12.12 Invoice Widgets
- Invoice statistics (pie chart by status)
- Draft invoices list
- Invoice overview (totals)
- Total invoice value
- Yearly payments chart

---

## 13. Estimate Management

### 13.1 Estimate CRUD
- **Create:** client_id, project_id, estimate_date, valid_until, note, items, discount, taxes
- **Edit:** Editable by creator or users with estimate permission
- **Delete:** Soft delete
- **Convert to Invoice:** Clone estimate data into new invoice

### 13.2 Estimate Statuses
- `draft` - Not yet sent
- `sent` - Sent to client
- `accepted` - Client accepted (records `accepted_by` user_id)
- `declined` - Client declined

### 13.3 Estimate Features
- Same item/tax/discount system as invoices (dual tax: tax_id, tax_id2)
- Comments/discussion per estimate
- PDF generation and email sending
- Public preview URL for client access
- Client acceptance with signature
- Custom fields
- Display ID with configurable prefix

### 13.4 Estimate Requests
- Clients can submit estimate requests via configurable forms
- `estimate_forms` defines form structure (title, fields)
- `estimate_requests` stores submissions with status: new, processing, estimated, closed
- Staff can assign requests to team members

### 13.5 Estimate Permissions
- `estimate` permission: all, own
- `own` = created_by matches current user
- Client contacts can view/accept their estimates

---

## 14. Proposal Management

### 14.1 Proposal CRUD
- **Create:** client_id, project_id, proposal_date, valid_until, content (rich text body), items, discount, taxes
- **Edit:** Full content editing with WYSIWYG
- **Delete:** Soft delete

### 14.2 Proposal Statuses
- draft, sent, accepted, declined, revised

### 14.3 Proposal Features
- Rich text content editor (Summernote/TinyMCE)
- Line items with pricing (same system as invoices)
- Dual tax support
- Comments/discussion
- PDF generation and email sending
- Public preview URL
- **Email tracking:** Records when client opens email (via `event_tracker`)
- **View tracking:** `total_views` count, `last_preview_seen` timestamp
- Client acceptance with signature
- Templates (`proposal_templates` table)
- Convert to invoice/estimate/contract

### 14.4 Proposal Permissions
- Accessible by admin and staff with proposal permissions
- Client contacts can view/accept proposals sent to their client

---

## 15. Contract Management

### 15.1 Contract CRUD
- **Create:** client_id, project_id, contract_date, valid_until, content (rich text body), items, discount, taxes
- **Edit:** Full content editing with WYSIWYG
- **Delete:** Soft delete

### 15.2 Contract Statuses
- draft, sent, accepted, declined

### 15.3 Contract Features
- Rich text content editor
- Line items with pricing
- Dual tax support
- PDF generation (can be disabled for clients via `disable_contract_pdf_for_clients`)
- Public preview URL
- **Dual signatures:** Client acceptance (`accepted_by`) AND staff signing (`staff_signed_by`)
- Templates (`contract_templates` table)
- Tasks linked to contract (context='contract')
- Files attached to contract
- Custom fields

---

## 16. Order Management & Store

### 16.1 Order System
- **Store:** Product/service catalog visible to clients and visitors
- **Cart:** Items with `order_id=0` represent cart items (tracked by `created_by` or `created_by_hash` for guests)
- **Processing:** Cart items being finalized
- **Order:** Finalized order with status tracking

### 16.2 Order Statuses
- Configurable via `order_status` table with title and color
- Status updates tracked

### 16.3 Order Features
- Line items from catalog
- Tax calculation (using `order_tax_id`, `order_tax_id2` from settings)
- Linked invoices (auto-generated or manual)
- Invoice payment tracking per order
- Guest cart support via `created_by_hash`
- Tasks linked to order (context='order')
- Custom fields

### 16.4 Order Reports
- Summary view
- Monthly breakdown
- Status distribution

### 16.5 Store Access
- Controlled by `module_order` setting
- Client access: `client_can_access_store` setting
- Visitor access: `visitors_can_see_store_before_login` setting
- Item visibility: `show_in_client_portal` per item

---

## 17. Subscription Management

### 17.1 Subscription CRUD
- **Create:** client_id, title, description, items, taxes, bill_date, repeat settings
- **Edit:** Editable while in draft/future status
- **Cancel:** Records cancelled_by user and cancelled_at timestamp

### 17.2 Subscription Statuses
- `draft` - Not yet active
- `active` - Currently running
- `future` - Scheduled to start
- `past_due` - Payment overdue
- `cancelled` - Cancelled

### 17.3 Subscription Types
- `app` - Internal/app-managed recurring billing
- Stripe-managed subscriptions (via `stripe_subscription_id`)

### 17.4 Recurring Logic
- `repeat_every` + `repeat_type` (days/months/years)
- `next_recurring_date` for next invoice generation
- `no_of_cycles` = total invoices to generate (0 = unlimited)
- Cron job auto-generates invoices on schedule

### 17.5 Stripe Integration
- Link subscription to Stripe product/price
- Stripe tax mapping
- Stripe webhook handles payment events
- Stripe customer ID management per client

### 17.6 Subscription Features
- Labels/tags
- Linked invoices (auto-generated)
- Tasks (context='subscription')
- Custom fields
- Display ID with prefix
- Reminders (subscription-specific reminder settings)

---

## 18. Expense Management

### 18.1 Expense CRUD
- **Create:** title, description, amount, expense_date, category_id, project_id, user_id, client_id, taxes, files
- **Edit:** All fields editable
- **Delete:** Soft delete

### 18.2 Expense Features
- Category-based organization (`expense_categories`)
- Dual tax support (tax_id, tax_id2)
- File attachments (receipt uploads)
- Link to project, user, or client
- Custom fields

### 18.3 Recurring Expenses
- Same recurring logic as invoices: recurring flag, repeat_every, repeat_type, cycles
- Cron job creates new expense records on schedule

### 18.4 Expense Reports
- Category breakdown (pie chart)
- Monthly summary
- Yearly chart
- Income vs. Expenses comparison (income from `invoice_payments`)
- Custom date range summary
- Multi-currency conversion support

### 18.5 Excel Import
- Bulk import expenses from Excel/CSV

---

## 19. Ticket/Support System

### 19.1 Ticket CRUD
- **Create:** title, client_id, project_id, ticket_type_id, assigned_to, description, labels
- **Edit:** Status, assignment, type, labels
- **Delete:** Admin only, cascade deletes comments and files

### 19.2 Ticket Statuses
- `new` - Just created
- `open` - Being worked on
- `client_replied` - Client added a comment
- `closed` - Resolved
- "Open" filter matches: new + open + client_replied

### 19.3 Ticket Features
- **Types:** Configurable ticket types/categories
- **Assignment:** Assign to staff member
- **Comments/Replies:** Threaded discussion with file attachments
- **Templates:** Pre-defined ticket templates
- **Labels:** Tagging system (context='ticket')
- **Client Self-Service:** Clients can create and view their tickets
- **Batch Update:** Bulk status/assignment changes
- **Ticket Merging:** Merge duplicate tickets
- **Custom Fields:** Dynamic fields per ticket
- **Last Activity Tracking:** `last_activity_at` updated on every change

### 19.4 Email Piping (IMAP)
- Cron job connects to configured IMAP mailbox
- Reads unread emails
- Extracts ticket ID from email subject (pattern matching)
- **New email = new ticket**: If no ticket ID found, creates new ticket
- **Reply email = comment**: If ticket ID found, adds comment to existing ticket
- Handles attachments (downloads and saves)
- Email content cleaned via `EmailReplyParser` (strips quoted text)
- Configurable IMAP settings in Settings > Integration
- Supports Outlook/Office 365 via separate `Outlook_imap` library

### 19.5 Auto-Close
- Cron job checks tickets with no activity for configurable period
- Automatically closes inactive tickets

### 19.6 Ticket Reports
- Status distribution chart
- Created/resolved by date
- Type distribution
- Resolution metrics

### 19.7 Ticket Permissions
- `ticket` permission: all, specific (by ticket type), assigned_only
- Client contacts see tickets for their client
- Creator can see their own tickets

### 19.8 External Tickets
- External ticket creation form for non-logged-in users
- Public-facing ticket submission

---

## 20. Leave Management

### 20.1 Leave Types
- Configurable via `leave_types` table
- Each type has: title, color, status (active/inactive)
- Examples: Casual Leave, Sick Leave, Annual Leave, etc.

### 20.2 Leave Application Flow
1. Employee submits leave request: leave_type, start_date, end_date, reason
2. System calculates `total_days` and `total_hours`
3. Status set to `pending`
4. Notification sent to approvers
5. Manager reviews and approves/rejects
6. `checked_by` and `checked_at` recorded
7. Approved leaves appear on calendar

### 20.3 Leave Statuses
- `pending` - Awaiting approval
- `approved` - Approved by manager
- `rejected` - Rejected by manager
- `cancelled` - Cancelled by employee

### 20.4 Leave Features
- Leave summary: Total approved days by type per employee
- Yearly leave tracking per team member
- Calendar integration (approved leaves show on calendar)
- "On leave today" filter
- Pending approval widget for managers

### 20.5 Leave Permissions
- `leave` permission: all, specific (specific members)
- Employees can submit and view own leaves
- Managers can approve/reject based on permission

---

## 21. Team & HR Management

### 21.1 Team Structure
- `team` table: Team groupings (title)
- Team members assigned to teams
- Team-based access control for leads and events

### 21.2 Team Member Views
- **Profile Page** with tabs:
  - General Info (contact, avatar, social links)
  - Job Info (hire date, salary, salary_term, job_title, department)
  - Projects (assigned projects list)
  - Attendance Info (attendance records, summary)
  - Weekly/Monthly Attendance views
  - Leave Info (leave applications, yearly leave summary)
  - Expenses (employee expenses)
  - Files (personal file storage)
  - Notes (admin notes about employee)
  - Preferences (language, notifications)

### 21.3 Team Member Management
- **Invite:** Send email invitation to join
- **Deactivate:** Set status to inactive (prevents login)
- **Delete:** Soft delete
- Only admin or users with `team_member_update_permission` can edit team members

### 21.4 Team Widgets
- Active members count
- Members on projects
- Clocked in/out members
- Team overview statistics

---

## 22. Messaging & Chat

### 22.1 Message System
- **Threading:** Parent messages (`message_id=0`) and replies (`message_id=parent_id`)
- **Inbox/Sent:** Separate views for received and sent messages
- **Chat Interface:** Real-time chat-like UI for conversations

### 22.2 Message Features
- **Compose:** Subject, message body, to_user_id, file attachments
- **Reply:** Reply to existing thread
- **Read Status:** `read_by` CSV field tracks who has read
- **Delete:** Per-user soft delete (`deleted_by_users` CSV)
- **Unread Count:** Badge showing unread messages
- **File Attachments:** Upload files with messages

### 22.3 Messaging Permissions
- Staff-to-staff: Controlled by `message_permission` (all/no/specific)
- Staff-to-client: Only if user is in `client_message_users` setting
- Client-to-staff: Only to users listed in `client_message_users`
- Client-to-client: Only to own client contacts if `client_message_own_contacts` is enabled
- **Bidirectional check:** System validates both sender and receiver can message each other

### 22.4 Chat Features
- Active chat list with last message preview
- Real-time updates via Pusher
- Unread message count per conversation
- Last online status

---

## 23. Notifications System

### 23.1 Event-Based Notifications
The system generates notifications for ~100+ event types across all modules.

**Event Examples:**
- `project_created`, `project_completed`, `project_deleted`
- `project_task_created`, `project_task_updated`, `project_task_commented`
- `project_task_assigned`, `project_task_deadline`, `project_task_reminder`
- `invoice_created`, `invoice_payment_confirmation`
- `estimate_sent`, `estimate_accepted`, `estimate_request_received`
- `ticket_created`, `ticket_commented`, `ticket_closed`
- `leave_application_submitted`, `leave_approved`, `leave_rejected`
- `message_received`
- `announcement_created`
- And many more...

### 23.2 Notification Channels
1. **Web Notification:** In-app notification center with bell icon badge
2. **Email Notification:** Email sent using email templates
3. **Pusher (Real-time):** Browser push notification via Pusher
4. **Slack:** Webhook notification to Slack channel

### 23.3 Notification Routing
The `notify_to_terms` field in `notification_settings` defines who receives each event:
- `team_members` - All staff
- `team` - Specific team
- `project_members` - Project team
- `task_assignee` - Task assigned user
- `task_collaborators` - Task collaborators
- `client_all_contacts` - All contacts of the client
- `client_primary_contact` - Primary contact only
- `ticket_creator` - Ticket creator
- `comment_creator` - Comment author
- `leave_applicant` - Leave applicant
- Custom user selections

### 23.4 Notification Logic
1. Event fires in controller/model
2. `Notifications_model::create_notification($event, $user_id, $options)` called
3. System resolves recipients from `notify_to_terms`
4. Filters by permissions (e.g., does user have access to this project?)
5. Excludes notification creator
6. Creates web notification record
7. Sends email if `enable_email=1` for this event
8. Sends Pusher push if configured
9. Sends Slack webhook if configured (supports project-level Slack webhooks)

### 23.5 Notification Settings
- Per-event configuration: enable/disable email, web, Slack
- Per-user settings: `enable_web_notification`, `enable_email_notification`
- Notification checked timestamp: `notification_checked_at` marks last check time

### 23.6 Read Tracking
- `read_by` CSV field on notifications
- Uses `FIND_IN_SET` to check read status
- Unread count calculated from `created_at > notification_checked_at`

---

## 24. Calendar & Events

### 24.1 Event Types
- `event` - Calendar events (meetings, deadlines, etc.)
- `reminder` - Task/entity reminders

### 24.2 Event Features
- **Create:** title, description, start_date, end_date, color, location, labels
- **Share With:** `all` (all staff), `all_contacts` (client contacts), `member:ID`, `team:ID`, `contact:ID`
- **Attachments:** Link to projects, tasks, clients, tickets, proposals, contracts, subscriptions, invoices, orders, estimates
- **RSVP:** Users can confirm (`confirmed_by`) or reject (`rejected_by`) events
- **Labels:** Tag events (context='event')
- **Location:** Event location field

### 24.3 Recurring Events
- `repeat_type`: days, weeks, months, years
- `repeat_every`: Interval (e.g., every 2 weeks)
- `no_of_cycles`: Total occurrences
- **Cycle Limits:** 365 days, 520 weeks, 120 months, 50 years
- Dynamic date calculation for recurring event display

### 24.4 Calendar View
- FullCalendar.js integration
- **Filter Dropdown** (user preference saved in cookie):
  - Events, Holidays, Leave, Task Start Date, Task Deadline, Project Start Date, Project Deadline
- Holiday data from external API (India gov or custom URL)
- Color-coded by event type

### 24.5 Google Calendar Sync
- Two-way sync with Google Calendar
- `google_event_id` links local event to Google Calendar event
- `editable_google_event` flag controls if event can be modified locally
- Cron job syncs events periodically
- Per-user Google Calendar authorization

### 24.6 Event Reminders
- `next_recurring_time` for reminder scheduling
- Reminder snooze functionality
- Missed reminder count tracking
- Reminder notifications via all channels

---

## 25. File Management

### 25.1 File Storage Structure
```
/files/
  /general/           - General file uploads (by context)
  /profile_images/    - User avatars
  /project_files/     - Project attachments
  /timeline_files/    - Timeline/post files
  /system/            - System-generated files
  /temp/              - Temporary upload staging
  /screenshots/{user_id}/{year}/{month}/{day}/  - Desktop app screenshots
```

### 25.2 Upload Flow
1. File uploaded to temp directory first
2. Validated (type, size)
3. Moved to permanent location based on context
4. Record created in appropriate table (`project_files`, `general_files`, etc.)
5. Optional Google Drive upload if configured

### 25.3 File Manager
- **Folder System:** Hierarchical folders via `folders` table (parent_id for nesting)
- **Context-Based:** Files organized by entity (project, client, lead, team member, etc.)
- **Categories:** File categorization via `file_category` table
- **Sort:** Drag-and-drop file ordering

### 25.4 File Features
- **Preview:** Image/video preview in browser, Google preview for documents
- **Download:** Single file or ZIP archive for multiple files
- **Delete:** Removes file from storage and database record
- **Google Drive:** Optional storage on Google Drive with local reference
- **File Types Detected:** Images, videos, documents (with appropriate icons)
- **Size Display:** Human-readable format (KB, MB, GB, TB)

### 25.5 Multi-File Upload
- Dropzone.js integration for drag-and-drop
- Multiple file upload in single operation
- File preview before upload
- Progress indication

### 25.6 File Permissions
- Project files: Project members + admin
- Client files: Client contacts + permitted staff
- Team member files: Admin + self + permitted users
- General files: Based on context ownership

---

## 26. Notes System

### 26.1 Note Features
- **Create:** title, description (rich text), labels, category
- **Edit:** Full editing capability
- **Grid View:** Card-based layout for notes
- **Categories:** Organize notes via `note_category`
- **Labels:** Tag notes (context='note', user-specific)
- **Context:** Notes linked to clients, leads, team members, or standalone

### 26.2 Note Permissions
- Personal notes visible to creator only
- Entity notes (client, lead) visible to users with entity access
- Admin can view team member notes (`team_members_note_manage_permission`)

---

## 27. To-Do (Personal)

### 27.1 To-Do Features
- **Personal task list** (only visible to creator)
- **Create:** title, description, start_date, deadline, labels
- **Status:** to_do, done (toggle)
- **Sort:** Drag-and-drop ordering
- **Labels:** Personal labels (context='to_do')
- **Widget:** To-do list widget on dashboard

---

## 28. Timeline / Social Feed

### 28.1 Timeline Features
- Company-wide social feed
- **Posts:** description, files, share_with setting
- **Sharing:** all (everyone), team-based, member-based
- **Comments:** Comment on posts (uses `project_comments` with post context)
- **Likes:** Like posts and comments
- **File Attachments:** Upload files with posts

### 28.2 Timeline Permissions
- `timeline_permission`: all, specific (specific members)
- Posts visible based on share_with setting and user access

---

## 29. Announcements

### 29.1 Announcement Features
- **Create:** title, description, start_date, end_date, share_with
- **Share With:** all users, specific teams, specific members
- **Duration:** Displayed between start_date and end_date
- **Read Tracking:** `read_by` CSV field
- **Alert Widget:** Unread announcements shown as alert
- **Last Announcement Widget:** Dashboard widget showing latest

### 29.2 Announcement Permissions
- Only admin or settings admin can create/edit
- All users can view announcements shared with them

---

## 30. Reports & Analytics

### 30.1 Available Reports

**Invoice Reports:**
- Invoice summary by status
- Monthly invoice breakdown
- Yearly invoice breakdown
- Client-wise payment summary
- Yearly payments chart (Chart.js)

**Expense Reports:**
- Category breakdown (pie chart)
- Monthly expense summary
- Yearly expense chart
- Income vs. Expenses comparison
- Custom date range summary

**Timesheet Reports:**
- Employee-wise hours summary
- Task-wise time breakdown
- Type-wise (platform/task_type) time distribution

**Project Reports:**
- Team member summary (time/tasks per member)
- Client summary (projects/revenue per client)

**Lead Reports:**
- Status distribution
- Conversion metrics
- Team member performance

**Order Reports:**
- Order summary
- Monthly breakdown

**Ticket Reports:**
- Status distribution chart
- Type distribution
- Resolution metrics

### 30.2 Report Features
- Date range filtering
- Currency-based aggregation
- Export to PDF/Excel
- Chart visualizations (Chart.js)
- Multi-currency conversion for unified reporting

---

## 31. Dashboard & Widgets

### 31.1 Multi-Dashboard System
- Users can create **multiple custom dashboards**
- Each dashboard has: title, color, is_default, sort
- Widget grid layout with drag-and-drop arrangement
- Dashboard editor for adding/removing/rearranging widgets

### 31.2 Available Widgets (60+)

**Time & Attendance:**
- Clock in/out widget, Topbar clock widget
- Total time widget (large and small)
- Clock-in/out count widgets
- Clock status count widget
- Timecard statistics chart
- Missing time entries alert

**Tasks:**
- My open tasks count
- My task status summary
- Tasks overview statistics
- My tasks list
- All tasks kanban board

**Projects:**
- Project status count
- My open projects
- My starred/favorite projects
- Projects overview statistics
- Active members on projects

**Financial:**
- Invoice statistics (pie chart)
- Invoice overview (totals)
- Total invoice value
- Draft invoices list
- Yearly payments chart
- Income vs. Expenses
- Estimate sent statistics
- Client invoices/estimates/proposals

**Team:**
- All team members list
- Clocked in/out members
- Active members and clients
- Team members overview

**Other:**
- Activity logs
- Timeline/social feed
- Events today
- Upcoming events
- Reminders
- Next reminder
- Announcements (latest)
- Sticky notes
- Occasion/holiday greeting
- To-do list
- Open tickets list
- Ticket status (pie chart)
- New posts count
- Unread messages count
- New tickets count
- Total clients/contacts/leads
- Pending leave approval
- Company info
- Leads overview

### 31.3 Client Dashboard
- Separate dashboard for client contacts
- Limited widgets based on client permissions
- Client-specific data only

### 31.4 Widget Permissions
- Widget visibility based on user role and module access
- Some widgets admin-only
- Client dashboard has different widget set

---

## 32. Automation Engine

### 32.1 Automation Concept
Automations execute actions when specific events occur and conditions are met.

### 32.2 Automation Structure
```
Automation Rule:
  - Event Name (trigger)
  - Conditions (array of field checks)
  - Matching Type (all conditions / any condition)
  - Actions (array of operations)
```

### 32.3 Condition Operators
- `is_equal` - Exact match
- `is_not_equal` - Not equal
- `is_in_list` - Value in comma-separated list
- `is_not_in_list` - Value not in list
- `is_contains` - Contains substring
- `is_not_contains` - Does not contain
- `is_contains_in_list` - List contains value
- `is_not_contains_in_list` - List does not contain

### 32.4 Available Actions
- `update_field` - Update a field in the database record

### 32.5 Trigger Points
- Ticket events (new ticket created, ticket updated, etc.)
- Hook-based triggering via `RiseHooks` system

### 32.6 Automation Management
- Admin creates/edits automation rules
- Rules can be active/inactive
- Sort order for execution priority

---

## 33. Cron Jobs & Recurring Operations

### 33.1 Cron Job Runner
The `Cron_job` library runs on a scheduled basis (configured externally):

**Hourly Jobs:**
1. `create_recurring_invoices()` - Generate invoices from recurring templates
2. `create_recurring_expenses()` - Generate expenses from recurring templates
3. `create_recurring_tasks()` - Generate tasks from recurring templates
4. `create_subscription_invoices()` - Generate subscription invoices
5. `create_recurring_reminders()` - Create reminder logs from settings
6. `send_invoice_due_pre_reminder()` - Send pre-due-date invoice reminders
7. `send_invoice_due_after_reminder()` - Send overdue invoice reminders
8. `send_recurring_invoice_creation_reminder()` - Notify about upcoming recurring invoices
9. `send_task_reminder_notifications()` - Send task deadline reminders
10. `run_imap()` - Process incoming emails for ticket creation
11. `get_google_calendar_events()` - Sync Google Calendar
12. `close_inactive_tickets()` - Auto-close inactive tickets

**Daily Jobs:**
1. `remove_old_session_data()` - Clean expired sessions

### 33.2 Recurring Entity Logic (Common Pattern)
All recurring entities follow the same pattern:
1. Query for records where `recurring=1` AND `next_recurring_date <= today`
2. Check cycle limits: `no_of_cycles < 1` (unlimited) OR `no_of_cycles_completed < no_of_cycles`
3. Clone record with new dates
4. Increment `no_of_cycles_completed`
5. Calculate and update `next_recurring_date` based on `repeat_every` + `repeat_type`

---

## 34. Reminders System

### 34.1 Reminder Configuration
- `reminder_settings` table defines: context, context_id, frequency, next_reminder_date, user_id
- Reminders can be attached to any entity

### 34.2 Reminder Flow
1. Cron job calls `Reminders::create_reminders()`
2. Checks reminder_settings for due reminders
3. Creates entries in `reminder_logs`
4. `Reminders::send_available_reminders()` sends notifications
5. Updates `next_reminder_date` for next cycle

### 34.3 Reminder Widgets
- Upcoming reminders list
- Next reminder widget
- Missed reminder count

---

## 35. Custom Fields

### 35.1 Custom Field Definition
- `custom_fields` table: title, placeholder, field_type, related_to, required, show_in_table, show_in_invoice, options, sort

### 35.2 Supported Field Types
- Text input
- Textarea
- Email
- Date
- Time
- Number
- Select dropdown (single)
- Multi-select dropdown
- External link

### 35.3 Supported Entities (related_to)
- clients, client_contacts
- leads, lead_contacts
- projects, tasks
- invoices, estimates, proposals
- contracts, orders, subscriptions
- events, expenses
- team_members, timesheets
- tickets

### 35.4 Custom Field Values
- `custom_field_values` stores: custom_field_id, related_to_type, related_to_id, value
- Values queried via LEFT JOIN with custom field binding in model queries
- Custom fields can be filterable in list views
- Custom fields can appear in invoice/estimate/proposal PDFs

### 35.5 Custom Field Import
- Excel import supports custom field columns
- Columns matched by title to existing custom field definitions
- Auto-creates custom fields if `_get_existing_custom_field_id()` doesn't find match

---

## 36. Labels & Tags

### 36.1 Label System
- `labels` table: title, context, color, user_id
- Labels are context-specific (different labels per entity type)

### 36.2 Supported Contexts
- event, invoice, note, project, task, ticket, to_do, subscription, client

### 36.3 Label Usage
- Multiple labels per entity (stored as CSV in entity's `labels` field)
- Labels used for filtering in list views
- FIND_IN_SET used for label queries
- Personal labels for events, notes, to-dos (filtered by user_id)
- Shared labels for projects, tasks, tickets, etc.

---

## 37. Activity Logging & Audit Trail

### 37.1 Automatic Logging
The `Crud_model::ci_save()` method automatically logs:
- **Create:** Records new entity creation
- **Update:** Records field-level changes with before/after values
- **Delete:** Records deletion

### 37.2 Log Structure
- `log_type` - Entity type (task, project, client, etc.)
- `log_type_id` - Entity ID
- `log_for` - Parent context (project, general_task, etc.)
- `log_for_id` - Parent entity ID
- `action` - created, updated, deleted
- `changes` - Serialized field changes with old/new values
- `created_by` - User who made the change
- `created_at` - Timestamp

### 37.3 Activity Log Access
- Admin: See all logs
- Staff: See logs for own projects/tasks (based on membership)
- Assigned-only users: See only assigned task logs
- Client: See own project logs, excluding project comments

### 37.4 Activity Widgets
- Activity logs widget on dashboard
- Project history tab
- Entity-level activity timeline

---

## 38. Search

### 38.1 Global Search
- `Search` controller provides global search functionality
- Searches across: projects, tasks, clients, leads, invoices, estimates, proposals, contracts, tickets
- Results filtered by user permissions
- Quick search from topbar

---

## 39. Settings & Configuration

### 39.1 Settings Storage
- `settings` table: key-value store with `setting_name` and `setting_value`
- Two types: `app` (global) and `user` (per-user with `user_{id}_{name}` pattern)
- Settings cached in `config('Rise')->app_settings_array`

### 39.2 General Settings
- Company name, address, logo
- Default language, timezone, date format
- Login page settings (landing page redirect)
- GDPR compliance options

### 39.3 Module Settings
- Module enable/disable toggles:
  - `module_project`, `module_invoice`, `module_ticket`, `module_leave`, `module_attendance`
  - `module_project_timesheet`, `module_expense`, `module_estimate`, `module_order`
  - `module_message`, `module_announcement`, `module_event`
  - `module_note`, `module_todo`, `module_timeline`
  - `module_contract`, `module_proposal`, `module_subscription`
  - `module_lead`, `module_knowledge_base`, `module_help`

### 39.4 Invoice Settings
- Invoice prefix, starting number
- Default tax settings
- Payment terms
- Reminder settings (days before/after due date)
- Lock state: `enable_invoice_lock_state` (prevents editing after sent)
- Tolerance: `get_paid_status_tolarance()` for rounding in payment matching

### 39.5 Project Settings
- Default project status
- Task settings (default status, priority)
- Project-level settings override via `project_settings` table

### 39.6 Task Settings
- Default task status and priority
- Estimation time configuration

### 39.7 Client Settings
- Client permissions (can create projects, tasks, etc.)
- Client login settings
- Client message settings
- Default client dashboard configuration

### 39.8 Notification Settings
- Per-event enable/disable for email, web, Slack
- Default notification preferences
- Pusher configuration
- Slack webhook URL

### 39.9 Integration Settings
- Stripe API keys and webhook
- PayPal API credentials
- Google Drive client ID/secret
- Google Calendar credentials
- IMAP email settings (host, port, credentials)
- reCAPTCHA site key/secret
- Pusher app credentials
- Slack webhook URL
- GitHub/Bitbucket integration

### 39.10 Other Settings
- Currency settings (default currency, conversion rates)
- IP restriction
- CSRF configuration
- Cron job URL
- Database backup settings
- PWA settings
- Color theme settings
- Custom CSS
- Footer/topbar customization

---

## 40. Payment Gateway Integrations

### 40.1 Stripe Integration
**Library:** `Libraries/Stripe.php`

**Features:**
- **Checkout Sessions:** Create Stripe checkout for one-time payments
- **Subscriptions:** Create and manage Stripe subscriptions
- **Customer Management:** Auto-create Stripe customers from clients
- **Webhook Handling:** Process Stripe IPN events (payment_intent.succeeded, etc.)
- **Product/Price Management:** List products and prices
- **Tax Rates:** Sync tax rates with Stripe

**Flow:**
1. Client clicks "Pay" on invoice/subscription
2. System creates Stripe checkout session via `get_stripe_checkout_session()`
3. Client redirected to Stripe checkout page
4. After payment, Stripe sends webhook to `/webhooks_listener`
5. System validates webhook, records payment in `invoice_payments`
6. Updates invoice status automatically
7. Triggers order status update if linked to order (via Hook)

### 40.2 PayPal Integration
**Library:** `Libraries/Paypal.php`

**Features:**
- **Checkout URL:** Generate PayPal payment URL
- **OAuth:** API key-based authentication with access tokens
- **IPN Validation:** Validate PayPal payment notifications
- **Payment Processing:** Execute approved payments

**Flow:**
1. Client clicks "Pay with PayPal"
2. System generates PayPal checkout URL via `get_paypal_checkout_url()`
3. Client redirected to PayPal
4. After approval, PayPal redirects back with approval code
5. System executes payment via `is_valid_ipn()`
6. Records payment in `invoice_payments`

### 40.3 Paytm Integration
**Library:** `Libraries/Paytm.php`
- Indian payment gateway integration
- Transaction processing and verification

### 40.4 Payment Methods Configuration
- `payment_methods` table stores gateway settings
- Settings serialized (API keys, secrets, URLs)
- Multiple payment methods can be active
- `available_on_invoice` flag controls per-invoice visibility
- `minimum_payment_amount` for minimum transaction threshold

---

## 41. Google Drive Integration

### 41.1 Setup
- Requires Google API client ID and secret
- OAuth2 authorization flow
- Access/refresh tokens stored in settings

### 41.2 Features
- **Upload:** Files uploaded to Google Drive instead of local storage
- **Download:** Proxy download through application
- **Folder Management:** Auto-creates folder structure on Drive
- **File Permissions:** Make files public for sharing
- **Resumable Upload:** Large file support with chunked upload
- **Move:** Move files between Drive folders

### 41.3 File Reference
- When Google Drive is enabled, `file_id` stores Drive file ID
- `get_source_url_of_file()` returns appropriate URL (local or Drive)
- Files can be stored locally or on Drive (configurable)

---

## 42. Google Calendar Integration

### 42.1 Setup
- Requires Google Calendar API credentials
- Per-user authorization
- OAuth2 flow for calendar access

### 42.2 Sync Features
- Import events from Google Calendar
- Export events to Google Calendar
- `google_event_id` links local events to Google Calendar events
- `editable_google_event` flag controls local editability
- Cron job handles periodic sync

---

## 43. Email Integration (IMAP)

### 43.1 IMAP Configuration
- Host, port, encryption (SSL/TLS), username, password
- Supports standard IMAP and Outlook/Office 365

### 43.2 Email-to-Ticket Flow
1. Cron job connects to IMAP server via `Imap::authorize_imap_and_get_inbox()`
2. Reads unread emails
3. For each email:
   a. Extract sender, subject, body, attachments
   b. Check subject for ticket ID pattern
   c. If ticket ID found → add comment to existing ticket
   d. If no ticket ID → create new ticket
   e. Download and save attachments
   f. Mark email as read
4. Email body cleaned with `EmailReplyParser` to strip quoted text

### 43.3 Outlook Integration
- Separate `Outlook_imap` and `Outlook_smtp` libraries
- Microsoft OAuth2 for Outlook/Office 365
- IMAP and SMTP support for Outlook

---

## 44. Real-Time Notifications (Pusher)

### 44.1 Pusher Setup
- Pusher app credentials stored in settings
- JavaScript `notification_handler.js` connects to Pusher channel

### 44.2 Push Notification Flow
1. Server-side event triggers notification
2. `send_push_notifications()` called
3. Pusher API sends event to subscribed clients
4. Browser notification shown (with sound, configurable)
5. Notification badge updated in real-time

### 44.3 Browser Notifications
- Desktop push notifications via Notification API
- Sound alerts (configurable)
- Click to navigate to relevant page

---

## 45. Slack Integration

### 45.1 Configuration
- Global Slack webhook URL in settings
- Per-project Slack webhook (project_settings)

### 45.2 Notification Flow
1. Event triggers notification
2. If Slack enabled for event → `send_slack_notification()` called
3. Formats message with notification details
4. Sends POST to Slack webhook URL
5. Supports project-specific Slack channels

---

## 46. PDF Generation

### 46.1 TCPDF Library
- `Libraries/Pdf.php` extends TCPDF
- Custom header with optional background image
- PDF types: invoice, estimate, proposal, contract, order, subscription

### 46.2 PDF Templates
- 3 header style variants per document type
- Company logo placement
- Bill From / Bill To sections
- Line items table
- Tax and discount calculations
- Total section
- Custom CSS for PDF styling (`assets/css/invoice.css`)

### 46.3 PDF Features
- Download as PDF file
- Print-friendly HTML version
- Inline PDF preview in browser
- Custom fields rendered in PDF (if `show_in_invoice` enabled)

---

## 47. Excel/CSV Import

### 47.1 Import Flow
1. User uploads Excel/CSV file
2. System validates file format
3. Validates headers against expected columns
4. Validates each row data
5. Shows preview with error highlighting
6. User confirms import
7. Data saved with custom field values

### 47.2 Supported Import Entities
- Clients
- Leads
- Projects
- Tasks
- Expenses
- Items (catalog)
- Team members

### 47.3 Import Features
- Header mapping to database fields
- Custom field column support
- Row-level error reporting
- Preview before commit
- Duplicate detection

---

## 48. Knowledge Base & Help

### 48.1 Knowledge Base
- `help_articles` table: title, description (rich text), category_id, sort, status
- `help_categories` table: title, description, sort
- Article rating: helpful/not helpful via `article_helpful_status`
- Public or internal articles (via status)

### 48.2 Help System
- Article search functionality
- Category-based navigation
- Helpful/unhelpful voting
- Sort order within categories

---

## 49. CMS Pages

### 49.1 Pages
- `pages` table: title, slug, content, status, internal_use_only
- Custom pages accessible via `/about/{slug}`
- Internal pages (visible only to logged-in users)
- WYSIWYG content editing

---

## 50. Plugin System

### 50.1 Plugin Architecture
- Plugin directory: `/plugins/`
- Plugin activation/deactivation
- Plugin helper functions (`plugin_helper.php`)
- Hook system for plugin integration
- Custom storage integration support

### 50.2 Hook System
- `Libraries/Hooks.php` - Event hook system
- `RiseHooks.php` and `RiseCustomHooks.php` configuration
- Hooks for: order status after payment, automation triggers, ticket events

---

## 51. PWA (Progressive Web App)

### 51.1 PWA Features
- Service Worker (`sw/sw.js`) for offline capability
- Install prompt on dashboard
- Configurable PWA settings (app name, icon, theme color)
- Mobile-optimized layout

---

## 52. API for Desktop Application

### 52.1 Authentication Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/v1/auth/login` | Login with email/password, returns API key |
| POST | `/api/v1/auth/logout` | Revoke API key |
| GET | `/api/v1/auth/validate` | Validate API key, return user info |

### 52.2 Task Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/v1/tasks` | List tasks (filters: project_id, assigned_to, status_id, limit, skip) |
| GET | `/api/v1/tasks/search?q=term` | Search tasks by title/description (max 50) |
| GET | `/api/v1/tasks/{id}` | Get task details |
| POST | `/api/v1/tasks` | Create task (required: title, project_id) |

### 52.3 Time Tracking Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/v1/time/start` | Start timer (required: project_id, optional: task_id, note) |
| POST | `/api/v1/time/stop` | Stop active timer (optional: time_entry_id, note) |
| GET | `/api/v1/time/entries` | List time entries (filters: project_id, task_id, dates, status) |
| GET | `/api/v1/time/active` | Get currently active timer |

### 52.4 Screenshot Endpoints
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/v1/screenshots/upload` | Upload screenshot (multipart, max 10MB, auto-links to timer) |
| GET | `/api/v1/screenshots` | List screenshots (filters: user, task, project, dates) |
| GET | `/api/v1/screenshots/{id}` | Get screenshot details |
| GET | `/api/v1/screenshots/{id}/download` | Download screenshot file |
| GET | `/api/v1/screenshots/member/{user_id}` | Get member's screenshots |

### 52.5 API Response Format
```json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}

{
  "success": false,
  "error": "Error description",
  "code": "ERROR_CODE"
}
```

### 52.6 Error Codes
- `MISSING_API_KEY` - No API key provided
- `INVALID_API_KEY` - Key not found or expired
- `INVALID_CREDENTIALS` - Wrong email/password
- `VALIDATION_ERROR` - Missing required fields
- `NOT_FOUND` - Entity not found
- `ACCESS_DENIED` - Permission denied

### 52.7 Screenshot Storage
- Path: `/files/screenshots/{user_id}/{year}/{month}/{day}/`
- Auto-links to active timer if no time_entry_id provided
- Accepted formats: Images only (jpg, png, gif, bmp, webp)
- Max size: 10MB

---

## 53. Multi-Language (i18n)

### 53.1 Supported Languages (12)
1. English (default)
2. Spanish
3. French
4. German
5. Portuguese
6. Russian
7. Polish
8. Italian
9. Greek
10. Norwegian
11. Dutch
12. Czech

### 53.2 Language System
- Language files: `app/Language/{language}/default_lang.php`
- Custom overrides: `app/Language/{language}/custom_lang.php`
- `app_lang($key)` function for translations
- User-level language preference (`users.language`)
- Language selector in topbar (can be disabled for staff/clients separately)
- Plugin language JS for client-side translations

### 53.3 Date/Time Localization
- Timezone setting (global + per-user)
- Date format configurable
- Time format: 12-hour / 24-hour
- All timestamps stored as UTC, converted for display

---

## 54. Currency & Conversion

### 54.1 Currency System
- Default currency in settings (`default_currency`, `currency_symbol`)
- Per-client currency override
- Currency codes: Full ISO 4217 list available

### 54.2 Currency Formatting
- `to_currency($number, $currency)` - Format with symbol
- `to_decimal_format($number)` - Format decimal
- `unformat_currency($currency)` - Parse formatted string to number
- `ignor_minor_value($value)` - Ignore amounts < 0.05

### 54.3 Currency Conversion
- Conversion rates stored in settings as serialized array
- `get_converted_amount($currency, $value)` - Convert using stored rates
- Reports aggregate by currency with optional conversion

---

## 55. Security Features

### 55.1 CSRF Protection
- Cookie-based CSRF tokens
- Token name: `rise_csrf_token`
- Header name: `X-CSRF-TOKEN`
- Cookie name: `rise_csrf_cookie`
- 2-hour expiration
- Auto-included in AJAX requests via `csrf_ajax.php` helper

### 55.2 Input Validation
- `_get_clean_value()` in `Crud_model`:
  - Length validation (< 255 chars for non-text fields)
  - SQL injection prevention (blocks: ASCII, SUBSTRING, UNION, SELECT, INSERT, UPDATE, DELETE, DROP, ALTER, EXEC, SCRIPT, CONVERT, DECLARE, CAST, CHAR, NCHAR, VARCHAR, NVARCHAR, 0x hex)
  - Date format validation (YYYY-MM-DD)
  - Special character escaping
  - HTML sanitization

### 55.3 Authentication Security
- Password hashing (bcrypt, with MD5 legacy support)
- Session-based authentication with configurable session storage
- API key authentication with expiration
- Rate limiting (via CodeIgniter Throttle)
- reCAPTCHA for bot prevention

### 55.4 Access Control
- Role-based access (RBAC) with granular permissions
- Module-level access control
- Entity-level ownership checks
- Project membership verification
- IP restriction capability

### 55.5 File Security
- Upload type validation
- Upload size limits
- File stored outside web root where possible
- Download through controller (not direct file URL)

---

## 56. Email Templates

### 56.1 Template System
- `email_templates` table: template_name, email_subject, default_message, custom_message, event
- Templates linked to notification events
- WYSIWYG editing for custom messages
- Multi-language template support

### 56.2 Template Variables
- Dynamic placeholders replaced at send time
- Variables: {USER_NAME}, {APP_TITLE}, {INVOICE_ID}, {PROJECT_TITLE}, etc.
- Context-specific variables per event type

### 56.3 Email Sending
- SMTP configuration in settings
- Outlook SMTP support via separate library
- HTML email with template wrapping

---

## 57. Routing System

### 57.1 Route Configuration
```
GET / → Dashboard::index (homepage)
GET /about/{slug} → About::index/{slug} (CMS pages)

API Routes (/api/v1):
  POST auth/login, auth/logout
  GET auth/validate
  GET/POST tasks, tasks/search, tasks/{id}
  POST time/start, time/stop
  GET time/entries, time/active
  POST screenshots/upload
  GET screenshots, screenshots/{id}, screenshots/{id}/download, screenshots/member/{id}

Dynamic Routes (auto-generated from controller files):
  GET /{controller} → Controller::index
  GET /{controller}/{method} → Controller::{method}
  POST /{controller}/{method} → Controller::{method}
  
Excluded from auto-routing: About, App_Controller, Security_Controller
Case-insensitive controller names (lowercased in URL)
Special uppercase routes: /Plugins/*, /Updates/*
```

---

## 58. Frontend Architecture

### 58.1 Core Technologies
- **CSS Framework:** Bootstrap 5 (grid, components, utilities)
- **JavaScript:** jQuery 3.5.1 (DOM, AJAX, events)
- **DataTables:** Server-side processing tables with sort/filter/search/export
- **SCSS:** Compiled to CSS (18 color themes)

### 58.2 UI Pattern: AJAX Modals
- All create/edit forms load via AJAX modal dialogs
- Triggered by: `data-act="ajax-modal"` on anchor elements
- Form submission via AJAX with JSON response
- Modal closes on success, refreshes relevant data table

### 58.3 UI Libraries
- **Summernote** - Rich text editor
- **TinyMCE** - Alternative rich text editor
- **Dropzone** - Drag-and-drop file upload
- **Select2** - Enhanced dropdown/select
- **Bootstrap Datepicker** - Date selection
- **Bootstrap Timepicker** - Time selection
- **FullCalendar** - Calendar view
- **Chart.js** - Charts and graphs
- **Sortable.js** - Drag-and-drop list ordering
- **Frappe Gantt** - Gantt chart
- **Cropbox** - Image cropping
- **Signature Pad** - Digital signatures
- **Magnific Popup** - Lightbox for images/files
- **Perfect Scrollbar** - Custom scrollbars
- **Feather Icons** - SVG icon library
- **jQuery Validation** - Form validation
- **jQuery Form** - AJAX form submission
- **At.js** - @mention autocomplete
- **Moment.js** - Date/time manipulation
- **RecordRTC** - Audio/video recording

### 58.4 Responsive Design
- Mobile-first Bootstrap grid
- Responsive DataTables with column collapse
- Mobile-optimized modals
- PWA support for mobile

### 58.5 Color Themes (18 options)
Pre-built color schemes: 00BCD4 (Cyan), 17a589 (Teal), 1d2632 (Dark Blue), 1E202D (Charcoal), 2471a3 (Royal Blue), 2e4053 (Dark Gray), 2e86c1 (Blue), 404040 (Dark), 555a61 (Gray), 557bbb (Light Blue), 5d78ff (Purple-Blue), 839192 (Light Gray), 83c340 (Green), 884ea0 (Purple), a6acaf (Silver), a93226 (Red), d68910 (Orange)

### 58.6 Layout Structure
```
layout/
  ├── head.php (CSS, meta, global scripts)
  ├── topbar.php (top navigation, search, notifications, user menu)
  ├── left_menu.php (sidebar navigation, customizable per user type)
  ├── {content area} (controller-specific view)
  └── footer.php (scripts, global JS)
```

### 58.7 Left Menu (Sidebar)
- Customizable per user type (staff/client)
- Menu items controlled by permissions
- Drag-and-drop reordering
- Custom menu items can be added
- Collapsible sidebar
- Active menu highlighting based on current URL

---

## 59. File Storage Structure

```
/files/
  /general/                    - Context-based general files
  /profile_images/             - User avatar images (200x200)
  /project_files/              - Project attachment files
  /timeline_files/             - Timeline post attachments
  /system/                     - System-generated files
  /temp/                       - Temporary upload staging area
  /screenshots/
    /{user_id}/
      /{year}/
        /{month}/
          /{day}/              - Desktop app screenshots
```

---

## 60. Key Business Logic Patterns

### 60.1 Soft Deletes
- ALL entities use `deleted` field (0=active, 1=deleted)
- Default queries filter `deleted=0`
- Some entities support undo (`delete($id, $undo=true)` sets `deleted=0`)

### 60.2 Activity Logging
- `Crud_model::ci_save()` automatically tracks all field changes
- Before/after values stored as serialized data
- Activity context (log_for, log_for_id) links to parent entities
- Used in project history, entity timelines, audit trail

### 60.3 Comma-Separated Value (CSV) Fields
Many N:N relationships stored as CSV in a single field:
- `tasks.collaborators` - User IDs
- `clients.group_ids` - Client group IDs
- `tasks.labels` / `projects.labels` / etc. - Label IDs
- `projects.starred_by` / `clients.starred_by` - User IDs (format `:id:`)
- `messages.read_by` / `announcements.read_by` - User IDs
- `events.confirmed_by` / `events.rejected_by` - User IDs

Queries use `FIND_IN_SET()` for CSV field lookups.

### 60.4 Financial Document Pattern
All financial documents (invoices, estimates, proposals, contracts, orders, subscriptions) share:
- Line items table (title, description, quantity, unit_type, rate, total, sort)
- Dual or triple tax support
- Discount (percentage/fixed, before/after tax)
- Total calculation method (`get_sales_total_meta()`)
- Display ID with configurable prefix
- PDF generation and preview
- Email sending
- Status workflow
- Custom fields
- Client and project association
- Currency from client

### 60.5 Recurring Entity Pattern
Shared by invoices, expenses, tasks, subscriptions, events:
- `recurring` flag
- `repeat_every` + `repeat_type` (days/weeks/months/years)
- `no_of_cycles` (0 = unlimited)
- `no_of_cycles_completed` counter
- `next_recurring_date` for scheduling
- Cron job processes renewals

### 60.6 Permission Scoping Pattern
Controllers follow:
1. `init_permission_checker($module)` in constructor
2. Check access type in each action method
3. Pass `allowed_members` / `allowed_ticket_types` / `allowed_client_groups` to model queries
4. Models filter results based on access arrays

### 60.7 Star/Favorite Pattern
Projects and clients support starring:
- `starred_by` field stores `:user_id:` formatted CSV
- `add_remove_star($entity_id, $user_id, $type)` toggles
- `get_starred_entities($user_id)` retrieves favorites

### 60.8 Timezone Handling
- All datetime values stored as **UTC** in database
- Display conversion: `ADDTIME(time, offset)` in SQL queries
- Offset calculated by `get_timezone_offset()` helper
- Conversion functions: `convert_date_local_to_utc()`, `convert_date_utc_to_local()`

### 60.9 Cascade Deletion
When parent entities are deleted, child data is also removed:
- **Project deletion:** tasks, milestones, files, comments, activity logs, notifications
- **Client deletion:** contacts (users), general files, file storage
- **Task deletion:** comments, checklists, subtask references
- **Ticket deletion:** comments, comment files

### 60.10 Hook System
- `app_hooks()->do_action('hook_name', $data)` triggers hooks
- Hooks defined in `RiseHooks.php` and `RiseCustomHooks.php`
- Used for: post-payment order status update, automation triggers, pre-access checks

### 60.11 Custom Widget System
- Users can create custom HTML widgets for dashboards
- Stored in `custom_widgets` table
- Rendered as dashboard cards with drag-and-drop positioning

### 60.12 Filters (Saved Views)
- Users can save filter combinations for list views
- Filters stored with parameters (status, date range, assignee, etc.)
- Bookmark favorite filters
- Public/private filter visibility

---

## Appendix A: Complete Controller List (97 files)

### Web Controllers (88)
About, Announcements, Attendance, Automation, Checklist_groups, Checklist_template, Client_groups, Clients, Collect_leads, Company, Contacts, Contract, Contracts, Contract_templates, Cron, Custom_fields, Dashboard, Email_templates, Estimate, Estimate_requests, Estimates, Event_tracker, Events, Expense_categories, Expenses, External_tickets, File_manager, Filters, Forbidden, Google_api, Help, Invoice_payments, Invoices, Item_categories, Items, Knowledge_base, Labels, Lead_source, Lead_status, Leads, Leave_types, Leaves, Left_menus, Messages, Microsoft_api, Notes, Notification_processor, Notifications, Offer, Order_status, Orders, Pages, Pay_invoice, Payment_methods, Paypal_redirect, Paytm_redirect, Plugins, Pre_loader, Project_status, Projects, Proposal_templates, Proposals, Pwa, Reminder_settings, Reports, Request_estimate, Roles, Search, Settings, Signin, Signup, Store, Stripe_redirect, Subscriptions, Task_priority, Task_status, Tasks, Taxes, Team, Team_members, Ticket_types, Tickets, Timeline, Timesheet_reports, Todo, Updates, Upload_pasted_image, Uploader, Webhooks_listener

### API Controllers (6)
Api/Auth, Api/Base_api, Api/Holidays, Api/Screenshots, Api/Tasks, Api/Time

### Base Controllers (2)
App_Controller, Security_Controller

## Appendix B: Complete Model List (94 files)

Activity_logs_model, Announcements_model, Api_keys_model, Article_helpful_status_model, Attendance_model, Automation_settings_model, Checklist_groups_model, Checklist_items_model, Checklist_template_model, Ci_sessions_model, Client_groups_model, Clients_model, Company_model, Contract_items_model, Contract_templates_model, Contracts_model, Crud_model (base), Custom_field_values_model, Custom_fields_model, Custom_widgets_model, Dashboards_model, Email_templates_model, Estimate_comments_model, Estimate_forms_model, Estimate_items_model, Estimate_requests_model, Estimates_model, Event_tracker_model, Events_model, Expense_categories_model, Expenses_model, File_category_model, Folders_model, General_files_model, Help_articles_model, Help_categories_model, Invoice_items_model, Invoice_payments_model, Invoices_model, Item_categories_model, Items_model, Labels_model, Lead_source_model, Lead_status_model, Leave_applications_model, Leave_types_model, Likes_model, Messages_model, Milestones_model, Note_category_model, Notes_model, Notification_settings_model, Notifications_model, Order_items_model, Order_status_model, Orders_model, Pages_model, Payment_methods_model, Paypal_ipn_model, Pin_comments_model, Posts_model, Project_comments_model, Project_files_model, Project_members_model, Project_settings_model, Project_status_model, Projects_history_model, Projects_model, Proposal_comments_model, Proposal_items_model, Proposal_templates_model, Proposals_model, Reminder_logs_model, Reminder_settings_model, Roles_model, Screenshots_model, Settings_model, Social_links_model, Stripe_ipn_model, Subscription_items_model, Subscriptions_model, Task_priority_model, Task_status_model, Tasks_model, Taxes_model, Team_model, Ticket_comments_model, Ticket_templates_model, Ticket_types_model, Tickets_model, Timesheets_model, Todo_model, Users_model, Verification_model

## Appendix C: Complete Library List (22 files)

App_folders, Automations, Clean_data, Cron_job, Excel_import, Google, Google_calendar, Google_calendar_events, Hooks, Imap, Left_menu, Outlook_imap, Outlook_smtp, Paypal, Paytm, Pdf, ReCAPTCHA, Reminders, StreamResponse, Stripe, Template, Ticket

## Appendix D: Complete Helper List (12 files)

activity_logs_helper, api_helper, app_files_helper, currency_helper, date_time_helper, dev_tools_helper, general_helper, holidays_helper, notifications_helper, plugin_helper, reports_helper, widget_helper

## Appendix E: View File Count by Module

| Module | View Files |
|--------|-----------|
| Projects | 95+ |
| Clients | 60+ |
| Invoices | 45+ |
| Leads | 45+ |
| Tasks | 40+ |
| Tickets | 40+ |
| Estimates | 40+ |
| Orders | 40+ |
| Proposals | 35+ |
| Contracts | 35+ |
| Settings | 60+ |
| Team Members | 30+ |
| Attendance | 25+ |
| Expenses | 30+ |
| Subscriptions | 25+ |
| Dashboards | 15+ |
| Messages | 10+ |
| Other | 200+ |
| **Total** | **828** |
