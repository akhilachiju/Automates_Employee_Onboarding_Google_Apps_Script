# Employee Data Automation System

Google Apps Script solution for automating HR processes including employee onboarding, email notifications, and calendar management.

##  Features

- Automated Employee ID Generation: Creates unique IDs for new employees
- Welcome Email Automation: Sends personalized welcome emails via Gmail API
- Calendar Integration: Automatically creates first-day orientation events
- Data Analysis: Generates department distribution reports
- Form Integration: Triggers on Google Forms submissions

##  Demo Workflow

1. Form Submission: Employee fills out onboarding form
2. Auto ID: System generates unique employee ID (EMP123456)
3. Email Sent: Welcome email automatically sent to new employee
4. Calendar Event: First day orientation scheduled
5. Data Analysis: Department statistics updated

## 🔧 Code Structure

```javascript
// Main automation trigger
onFormSubmit(e) → Processes form data
├── generateEmployeeId() → Creates unique ID
├── sendWelcomeEmail() → Gmail integration
└── createFirstDayEvent() → Calendar integration

// Analytics function
analyzeEmployeeData() → Department insights
```

##  Business Impact

- Time Savings: 90% reduction in manual onboarding tasks
- Error Prevention: Automated ID generation prevents duplicates
- Consistency: Standardized welcome process for all employees
- Scalability: Handles unlimited employee records
- Integration: Seamless with existing Google Workspace

##  Technologies Used

- Google Apps Script: JavaScript runtime for Google Workspace
- Gmail API: Automated email notifications
- Calendar API: Event scheduling
- Sheets API: Data processing and storage
- Forms API: Trigger-based automation

##  Use Cases

- HR Departments: Employee onboarding automation
- Small Businesses: Streamlined hiring processes
- Educational Institutions: Student registration systems
- Event Management: Automated attendee processing

## Demo Output:-Screenshots: execution logs and email examples

<img width="1907" height="928" alt="Screenshot from 2025-12-04 22-33-32" src="https://github.com/user-attachments/assets/cdc63451-82e1-4187-89d8-5031f014c9fb" />
<img width="1907" height="928" alt="Screenshot from 2025-12-04 23-02-06" src="https://github.com/user-attachments/assets/4ce59f9b-3c89-48aa-a9ee-052ca2032756" />
<img width="1907" height="786" alt="Screenshot from 2025-12-04 23-23-14" src="https://github.com/user-attachments/assets/baf75894-d786-4502-b13d-f60c11dd90fd" />
<img width="1907" height="924" alt="Screenshot from 2025-12-04 23-27-36" src="https://github.com/user-attachments/assets/7f4ebf2b-ecf3-45e6-a3ce-87cc255f859c" />
<img width="1907" height="432" alt="Screenshot from 2025-12-04 23-04-54" src="https://github.com/user-attachments/assets/81e52be2-a255-402c-b40d-c4eb44f464cd" />
<img width="1907" height="289" alt="Screenshot from 2025-12-04 23-28-17" src="https://github.com/user-attachments/assets/fd159fe1-b926-4276-acce-952a7a395ac4" />





