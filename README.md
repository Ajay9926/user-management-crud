# User Management CRUD Application

A complete, production-ready React CRUD (Create, Read, Update, Delete) application for managing users with a configuration-driven form system.

## Overview

This is a fully responsive, modular user management application built with modern web technologies. The application demonstrates best practices in:

- **Configuration-Driven Architecture**: Add new form fields by updating a schema, not rewriting components
- **Clean Code Structure**: Modular, reusable components with proper separation of concerns
- **Type Safety**: Full TypeScript support throughout
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Production Ready**: Proper error handling, validation, and loading states

## Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Build Tool**: Vite (fast, modern bundler)
- **State Management**: React hooks + localStorage
- **Styling**: Pure CSS (one global stylesheet)
- **Package Manager**: npm

## Project Structure

```
user-management-crud/
├── src/
│   ├── components/
│   │   ├── UserForm.tsx       # Dynamic form component based on schema
│   │   ├── UserList.tsx       # User table with edit/delete actions
│   │   └── ConfirmDialog.tsx  # Reusable confirmation modal
│   ├── pages/
│   │   └── UsersPage.tsx      # Main page orchestrating CRUD operations
│   ├── services/
│   │   └── userService.ts     # Axios service for API calls
│   ├── schema/
│   │   └── userFormSchema.ts  # Form field configuration
│   ├── types/
│   │   └── user.ts            # TypeScript interfaces and types
│   ├── styles/
│   │   └── global.css         # Single global stylesheet
│   ├── App.tsx                # Root component
│   └── main.tsx               # Vite entry point


## Setup Instructions

### Prerequisites

- Node.js 16+ and npm

### Installation

1. **Clone or download the project**

```bash
cd user-management-crud
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

This starts the Vite dev server on `http://localhost:5173`. The app will automatically open in your default browser. Data is stored in localStorage and persists across sessions.

If you need to run the servers individually:


## Features

### ✅ Complete CRUD Operations

- **Create**: Add new users via the dynamic form
- **Read**: View all users in a responsive table
- **Update**: Edit existing user information
- **Delete**: Remove users with confirmation dialog

### ✅ Configuration-Driven Form

The form is completely driven by a schema configuration, making it extremely extensible:

**Schema Example** (`src/schema/userFormSchema.ts`):

```typescript
export const userFormSchema: FormFieldConfig[] = [
  {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    placeholder: 'Enter first name',
    required: true,
    validation: validateRequired,
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter email address',
    required: true,
    validation: (value) => validateRequired(value) || validateEmail(value),
  },
  // ... more fields
];
```

**Key Benefits**:
- Add new fields without touching component code
- Centralized validation logic
- Easy to maintain and modify
- Reusable across the application

### ✅ Extensibility

#### Adding a New Form Field

To add a new field like "Date of Birth" or "Address":

1. **Update the User type** (`src/types/user.ts`):

```typescript
export interface User {
  id?: string | number;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth?: string;  // Add this
}
```

2. **Add field to schema** (`src/schema/userFormSchema.ts`):

```typescript
{
  name: 'dateOfBirth',
  label: 'Date of Birth',
  type: 'text',
  placeholder: 'YYYY-MM-DD',
  required: false,
  validation: (value) => {
    if (!value) return null;
    const date = new Date(value);
    return isNaN(date.getTime()) ? 'Invalid date' : null;
  },
},
```

3. **Update initializeUsers** (if needed):

```json
{
  "users": [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phoneNumber": "+1 (555) 123-4567",
      "dateOfBirth": "1990-05-15"
    }
  ]
}
```

**That's it!** The form automatically renders the new field with validation.


### ✅ Responsive Design

- **Mobile**: Single-column form, stacked buttons
- **Tablet**: Multi-column form with adjusted spacing
- **Desktop**: Full-width grid layout with optimal readability

CSS breakpoints:
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

### ✅ Error Handling

- **Form Validation**: Real-time validation on blur, immediate feedback
- **API Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during async operations
- **Confirmation Dialogs**: Prevent accidental deletions

### ✅ Type Safety

Full TypeScript support ensures type safety throughout the application: