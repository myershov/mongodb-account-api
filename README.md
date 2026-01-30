# MongoDB Account API

A RESTful API for managing accounts with MongoDB, built with Express.js and TypeScript.

## Prerequisites

- Node.js (v20 or higher)
- MongoDB (local instance or MongoDB Atlas)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file from `.env.example` in the root directory:
```env
ORIGIN_URL=""

MONGODB_URI=""
MONGODB_NAME=""
```

## Running the Application

### Development Mode

Start the development server with hot reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in your `.env.local` file).

### API Documentation

Once the server is running, you can access the interactive Swagger API documentation at:

```
http://localhost:3000/api-docs
```

The Swagger UI provides:
- Interactive API testing
- Request/response schemas
- Example payloads
- All available endpoints

### Production Mode

1. Build the TypeScript code:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

### Type Checking

Run TypeScript type checking without building:
```bash
npm run typecheck
```

## API Endpoints

All account endpoints are prefixed with `/accounts`.

### Base URL
```
http://localhost:3000
```

### Account Endpoints

#### 1. List All Accounts
**GET** `/accounts`

Retrieves all accounts from the database.

**Response:**
- **200 OK**: Returns an array of account objects
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Example Account",
    "scope": "account",
    "createdAt": "2026-01-30T12:00:00.000Z",
    "updatedAt": "2026-01-30T13:00:00.000Z"
  }
]
```

---

#### 2. Get Account Statistics
**GET** `/accounts/stats`

Retrieves the count of accounts grouped by scope.

**Response:**
- **200 OK**: Returns an object with counts for each scope
```json
{
  "account": 10,
  "prospect": 5,
  "child": 3
}
```

**Example:**
```bash
GET /accounts/stats
```

---

#### 3. Get Account by ID
**GET** `/accounts/:id`

Retrieves a specific account by its MongoDB ObjectId.

**Parameters:**
- `id` (path parameter): MongoDB ObjectId of the account

**Response:**
- **200 OK**: Returns the account object
- **400 Bad Request**: Invalid account ID format
- **404 Not Found**: Account not found

**Example:**
```bash
GET /accounts/507f1f77bcf86cd799439011
```

---

#### 4. Create Account
**POST** `/accounts`

Creates a new account. The `createdAt` timestamp is automatically set, and `updatedAt` is not set (will be added on first update).

**Request Body:**
```json
{
  "name": "New Account",
  "scope": "account"
}
```

**Fields:**
- `name` (string, required): Account name
- `scope` (enum, required): Account scope - must be one of: `"account"`, `"prospect"`, or `"child"`

**Response:**
- **201 Created**: Returns the created account object
- **400 Bad Request**: Validation error (returns Zod error issues)

**Example Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "New Account",
  "scope": "account",
  "createdAt": "2026-01-30T12:00:00.000Z"
}
```

**Note:** `updatedAt` is not set on creation and will be `null` or absent until the account is updated.

---

#### 5. Replace Account (PUT)
**PUT** `/accounts/:id`

Completely replaces an existing account with new data. Preserves the original `createdAt` timestamp and sets `updatedAt` to the current time.

**Parameters:**
- `id` (path parameter): MongoDB ObjectId of the account

**Request Body:**
```json
{
  "name": "Updated Account Name",
  "scope": "prospect"
}
```

**Fields:**
- `name` (string, required): New account name
- `scope` (enum, required): New account scope - must be one of: `"account"`, `"prospect"`, or `"child"`

**Response:**
- **200 OK**: Returns the updated account object
- **400 Bad Request**: Validation error or invalid account ID
- **404 Not Found**: Account not found

**Note:** All fields must be provided. The `createdAt` field is preserved from the original account.

---

#### 6. Update Account (PATCH)
**PATCH** `/accounts/:id`

Partially updates an existing account. Only provided fields are updated. Preserves `createdAt` and sets `updatedAt` to the current time.

**Parameters:**
- `id` (path parameter): MongoDB ObjectId of the account

**Request Body:**
```json
{
  "name": "Partially Updated Name"
}
```
or
```json
{
  "scope": "child"
}
```
or both fields:
```json
{
  "name": "Updated Name",
  "scope": "account"
}
```

**Fields:**
- `name` (string, optional): Account name to update
- `scope` (enum, optional): Account scope to update - must be one of: `"account"`, `"prospect"`, or `"child"`

**Response:**
- **200 OK**: Returns the updated account object
- **400 Bad Request**: Validation error, invalid account ID, or no fields provided
- **404 Not Found**: Account not found

**Note:** At least one field (`name` or `scope`) must be provided. The `createdAt` field is never modified.

---

#### 7. Delete Account
**DELETE** `/accounts/:id`

Deletes an account from the database.

**Parameters:**
- `id` (path parameter): MongoDB ObjectId of the account

**Response:**
- **204 No Content**: Account successfully deleted
- **400 Bad Request**: Invalid account ID format
- **404 Not Found**: Account not found

---

## Account Model

### Schema

```typescript
{
  _id: ObjectId,        // MongoDB document ID
  name: string,         // Account name
  scope: "account" | "prospect" | "child",  // Account scope
  createdAt: Date,      // Creation timestamp (set automatically)
  updatedAt?: Date      // Last update timestamp (undefined on creation, set on update)
}
```

### Scope Values

- `"account"`: Standard account
- `"prospect"`: Prospect account
- `"child"`: Child account

## Validation

All requests are validated using Zod schemas:

- **Create/Update payloads**: Must include `name` (string) and `scope` (enum)
- **PATCH requests**: At least one field must be provided
- **Timestamps**: `createdAt` and `updatedAt` cannot be provided in request bodies - they are managed automatically by the server
- **Invalid data**: Returns 400 Bad Request with detailed Zod validation errors

## Error Responses

All error responses follow this format:

```json
{
  "error": "Error message"
}
```

For validation errors, an array of Zod issues is returned:

```json
[
  {
    "code": "invalid_type",
    "expected": "string",
    "received": "number",
    "path": ["name"],
    "message": "Expected string, received number"
  }
]
```
