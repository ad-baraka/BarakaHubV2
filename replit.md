# Baraka Employee Onboarding System

## Overview
An automated employee onboarding platform that streamlines the new hire process through email invitations, online form submissions, and automated document generation. The system integrates with DocuSign for electronic signatures and supports multi-stage document workflows.

## Architecture

### Email Invitation Workflow
1. **Admin selects template** - Choose from four templates via sidebar or dashboard button:
   - Full Time Employee - DIFC
   - Contractor - DIFC
   - Contractor
   - Contractor - Marketing
2. **Admin sends invitation** - HR admin enters new joiner's email, position, department, probation period, notice period, start date, and compensation details
3. **System generates unique token** - Creates a secure, one-time-use onboarding link
4. **Mock email sent** - Currently using console logging (see Email Integration below)
5. **New joiner completes form** - Accesses public onboarding page via unique token
6. **Data auto-populates** - Information appears in admin dashboard
7. **Documents generated** - Admin can create and send offer letter, contract, and ESOP agreement

### Template Selection Methods
- **Sidebar shortcuts** - Click on a specific template under "Send Invitation" to directly open invitation dialog
- **Dashboard button** - Click "Add New Joiner" button to open template selector, then choose template

### Tech Stack
- **Frontend**: React, Tailwind CSS, Shadcn UI, Wouter (routing), TanStack Query
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL (Neon) with Drizzle ORM
- **Storage**: In-memory storage (MemStorage) for development
- **Email**: Mock email service (console logging)

## Database Schema

### Tables
1. **invitations** - Stores email invitations with unique tokens
   - Fields: id, email, firstName, lastName, token, position, department, probationMonths, noticeMonths, startDate, salary, equityShares, vestingYears, cliffYears, vacationDays, remoteVacationDays, message, isUsed, createdAt, usedAt
   
2. **new_joiners** - Stores completed onboarding submissions
   - Fields: id, invitationId (FK), firstName, lastName, email, phone, address, position, department, probationMonths, noticeMonths, startDate, salary, equityShares, vestingYears, cliffYears, vacationDays, remoteVacationDays, document statuses, createdAt

3. **users** - Admin users (not currently implemented)

## API Endpoints

### Invitations
- `POST /api/invitations` - Send onboarding invitation
- `GET /api/invitations` - Get all invitations (admin)
- `GET /api/invitations/:token` - Verify invitation token

### Onboarding
- `POST /api/onboarding` - Submit public onboarding form

### Joiners
- `GET /api/joiners` - Get all new joiners (admin)
- `PATCH /api/joiners/:id/documents/:docType` - Update document status

## Email Integration

**Current Status**: Using mock email service that logs to console

**To add real email service**:
1. Choose a service:
   - **Resend** (recommended) - https://resend.com (free tier: 3,000 emails/month)
   - **SendGrid** - https://sendgrid.com (free tier: 100 emails/day)
   - **Gmail API** - Requires OAuth setup

2. Install SDK:
   ```bash
   npm install resend
   # or
   npm install @sendgrid/mail
   ```

3. Add API key to secrets:
   - Resend: `RESEND_API_KEY`
   - SendGrid: `SENDGRID_API_KEY`

4. Update `server/email.ts`:
   ```typescript
   import { Resend } from 'resend';
   const resend = new Resend(process.env.RESEND_API_KEY);
   
   export async function sendEmail(options: EmailOptions): Promise<void> {
     await resend.emails.send({
       from: 'onboarding@yourdomain.com',
       to: options.to,
       subject: options.subject,
       html: options.html,
     });
   }
   ```

## Document Template Management

The system now includes a document template management interface in the Documents section where administrators can configure Google Docs template links for each employment type.

### Current Implementation
- **4 Template Sections**: Full Time Employee - DIFC, Contractor - DIFC, Contractor, Contractor - Marketing
- **Document Types per Template**:
  - Full Time Employee - DIFC: Offer Letter, Employment Contract, ESOP Agreement
  - Contractors (all types): Offer Letter, Contractor Agreement
- **Storage**: Google Docs template links are stored in the database (`document_templates` table)
- **UI**: Collapsible sections for each template type with input fields for Google Docs links

### Integration Status

**Google Docs Integration**: Not currently set up
- User dismissed the Replit Google Docs connector
- Template links are stored as plain URLs
- To implement Google Docs API integration in the future:
  1. Set up Google Cloud Project
  2. Enable Google Docs API
  3. Create OAuth 2.0 credentials
  4. Store credentials as secrets: `GOOGLE_DOCS_CLIENT_ID`, `GOOGLE_DOCS_CLIENT_SECRET`
  5. Implement document generation logic using Google Docs API

**Gmail Integration**: Not currently set up
- User needs to set up Gmail connector or provide SMTP credentials
- Currently using mock email service (console logging)
- See "Email Integration" section for setup instructions

**DocuSign Integration**: No Replit connector available
- Manual integration required
- **Required Environment Variables**:
  - `DOCUSIGN_INTEGRATION_KEY`
  - `DOCUSIGN_USER_ID`
  - `DOCUSIGN_ACCOUNT_ID`
  - `DOCUSIGN_PRIVATE_KEY`
- **Setup Steps**:
  1. Create DocuSign developer account at https://developers.docusign.com
  2. Generate RSA key pair in Apps & Keys
  3. Grant consent via OAuth flow
  4. Install SDK: `npm install docusign-esign`
  5. Implement JWT authentication in `server/docusign.ts`

### Future Implementation
To complete the document workflow:
1. **Document Generation**: Use Google Docs API to copy templates and populate with joiner data
2. **PDF Conversion**: Convert populated Google Docs to PDF
3. **DocuSign Integration**: Send PDFs via DocuSign for signature
4. **Email Notification**: Use Gmail to send signing requests to joiners

## Development

### Running the App
```bash
npm install
npm run dev
```

### Database Setup
The application uses in-memory storage by default. To use PostgreSQL:
1. Ensure DATABASE_URL is set
2. Run migrations: `npm run db:push`

### Testing the Invitation Flow
1. Click "Add New Joiner" on dashboard
2. Select a template from the template selector dialog:
   - Full Time Employee - DIFC
   - Contractor - DIFC
   - Contractor
   - Contractor - Marketing
3. Fill in new joiner details (template is displayed in dialog)
4. Check console logs for "mock email" output
5. Copy the onboarding link from logs
6. Open link in new tab/browser
7. Complete the form
8. Verify data appears in dashboard

## Future Enhancements
- Add real email service integration
- Implement DocuSign for document signing
- Add authentication for admin users
- Create document template editor
- Implement sequential document workflow (offer → contract → ESOP)
- Add document status tracking and reminders
- Create employee dashboard for viewing documents
- Add document storage and retrieval

## Navigation Structure

### Sidebar Organization
- **Human Resources** (collapsible main section)
  - New Joiner Dashboard (/) - Overview with statistics
  - **Send Invitation** (collapsible sub-section)
    - Full Time Employee - DIFC - Opens invitation dialog for full-time DIFC employees
    - Contractor - DIFC - Opens invitation dialog for DIFC contractors
    - Contractor - Opens invitation dialog for standard contractors
    - Contractor - Marketing - Opens invitation dialog for marketing contractors
  - Onboarding Documents (/documents) - Document management
- **Settings** (footer) - Application settings including theme toggle

**Note:** The Send Invitation section appears before Onboarding Documents in the sidebar menu.

### Key Features
- **Collapsible sidebar** - Toggle button in header collapses sidebar to icon-only mode (20rem expanded, 3rem collapsed)
- Collapsible Human Resources section (open by default)
- Nested collapsible Send Invitation section with template shortcuts
- Settings positioned at bottom of sidebar
- Active route highlighting
- Smooth expand/collapse animations with rotating chevron icon
- Template buttons in sidebar directly open invitation dialog with pre-selected template
- Wider sidebar (20rem) accommodates longer template names like "Full Time Employee - DIFC"

## Project Structure
```
client/
  src/
    components/       # Reusable UI components
      app-sidebar.tsx        # Main sidebar with HR section and collapsible menu
      template-selector.tsx  # Template selection dialog for invitations
      invitation-dialog.tsx  # Send invitation form
    pages/           # Page components
    contexts/        # React contexts (theme)
    lib/             # Utilities and config
server/
  routes.ts         # API routes
  storage.ts        # Data storage interface
  email.ts          # Email service
shared/
  schema.ts         # Database schema and types
```

## Design System
- **Theme**: Dark mode by default with dark gray background (10% lightness)
- **Light Mode**: Available via Settings toggle, persisted to localStorage
- **Colors**: Uses HSL color system with semantic tokens for backgrounds, cards, and accents
- **Components**: Shadcn UI components with Tailwind CSS styling

## Template System

### Available Templates
1. **Full Time Employee - DIFC** - Standard full-time employment contract for DIFC employees
   - Currency: AED (Arab Emirates Dirham)
   - Automatic salary breakdown:
     - Basic Salary (60%)
     - Housing Allowance (30%)
     - Transport Allowance (10%)
2. **Contractor - DIFC** - Independent contractor agreement for DIFC-based contractors
   - Currency: USD
3. **Contractor** - Standard independent contractor agreement
   - Currency: USD
4. **Contractor - Marketing** - Independent contractor agreement for marketing contractors
   - Currency: USD

### Implementation Details
- Template selection is the first step in the invitation workflow
- Template selector appears when clicking "Send Invitation" button
- Selected template is displayed in the invitation dialog
- Template choice is currently UI-only and not persisted to database
- Template selection state is cleared when invitation dialog closes
- **Full Time Employee - DIFC** template displays conditional salary breakdown:
  - Input field labeled "Total Annual Salary (AED)"
  - Real-time calculation of salary components
  - Breakdown displayed with visual border grouping
- Other templates show simple "Annual Salary (USD)" field

## Notes
- The `/onboard/:token` route is public (no sidebar/auth)
- All other routes require the sidebar layout
- Mock email content is logged to server console
- Invitation tokens are single-use and invalidated after form submission
- Theme preference persists across sessions via localStorage
- Send Invitation dialog is sized at 480px width with 85vh max-height and vertical scrolling for better browser fit
- Template selector uses unique data-testid attributes for test automation
