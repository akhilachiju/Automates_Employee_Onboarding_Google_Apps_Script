// Employee Data Automation System
// Automates employee onboarding data collection and processing

function onFormSubmit(e) {
  const sheet = SpreadsheetApp.openById('<SPREADSHEET_ID>').getActiveSheet();
  
  // Auto-generate employee ID
  const employeeId = generateEmployeeId();
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow, 1).setValue(employeeId);
  
  // Get form data from the sheet (correct column mapping)
  const rowData = sheet.getRange(lastRow, 1, 1, 6).getValues()[0];
  const name = rowData[1];    // Column B - Name
  const email = rowData[2];   // Column C - Email  
  const startDate = rowData[4]; // Column E - Start Date
  
  // Send welcome email and create calendar event
  if (name && email && startDate) {
    sendWelcomeEmail(name, email);
    createFirstDayEvent(name, startDate);
  }
  
  console.log('Employee ID added:', employeeId, 'for', name);
}

function generateEmployeeId() {
  const timestamp = new Date().getTime().toString().slice(-6);
  return `EMP${timestamp}`;
}

function sendWelcomeEmail(name, email) {
  const subject = 'Welcome to the Team!';
  const body = `Hi ${name},\n\nWelcome to the team! Your onboarding process has been initiated.\n\nBest regards,\nPeople Team`;
  
  GmailApp.sendEmail(email, subject, body);
}

function createFirstDayEvent(name, startDate) {
  const calendar = CalendarApp.getDefaultCalendar();
  const eventDate = new Date(startDate);
  
  calendar.createEvent(
    `${name} - First Day Onboarding`,
    eventDate,
    new Date(eventDate.getTime() + 2 * 60 * 60 * 1000), // 2 hours
    {description: 'New employee first day orientation'}
  );
}

// Data analysis function
function analyzeEmployeeData() {
  const sheet = SpreadsheetApp.openById('<SPREADSHEET_ID>').getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  const departments = {};
  for (let i = 1; i < data.length; i++) {
    const dept = data[i][4];
    departments[dept] = (departments[dept] || 0) + 1;
  }
  
  console.log('Department Distribution:', departments);
  return departments;
}

// TEST FUNCTIONS - Run these individually
function testEmployeeId() {
  const id = generateEmployeeId();
  console.log('Generated Employee ID:', id);
}

function testWelcomeEmail() {
  // Use your own email for testing
  sendWelcomeEmail('Test User', '<your-email@domain.com>');
  console.log('Welcome email sent!');
}

function testCalendarEvent() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  createFirstDayEvent('Test Employee', tomorrow);
  console.log('Calendar event created!');
}

function testResults() {
  const result = analyzeEmployeeData();
  console.log(result);
  console.log('Engineering:', result['Engineering']);
  console.log('Total departments:', Object.keys(result).length);
}
