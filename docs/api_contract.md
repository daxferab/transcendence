# API Contract — Focus App

This document is the working agreement between the frontend and backend. If we change a route, field, response, or error code, update this document and notify the other person before merging the change.

## General rules

- API routes use the `/api` prefix.
- Requests and responses use JSON, except file uploads.
- Private routes require a logged-in user.
- The browser sends the session cookie with requests.
- Dates are ISO 8601 strings in UTC.
- Errors use a code, not a user-facing message. The frontend translates the code into the current language.
- A user can only read or change their own timers, tasks, and notifications.
- The server is the source of truth for session start and end times.

Example error:

```json
{ "error": "TIMER_ALREADY_RUNNING" }
```

Common status codes:

| Status | Meaning |
| --- | --- |
| 200 | Request succeeded |
| 201 | A resource was created |
| 204 | Request succeeded with no response body |
| 400 | Invalid input |
| 401 | User is not logged in or credentials are invalid |
| 404 | Resource does not exist or is not available to the user |
| 409 | Request conflicts with the current state |
| 429 | Rate limit exceeded |

## Authentication and account

The root route (`/`) contains registration and login. A logged-in user visiting `/` is redirected to `/dashboard`; private routes redirect unauthenticated users to `/`.

| Method and route | Purpose |
| --- | --- |
| `POST /api/auth/register` | Register with email, username, and password |
| `POST /api/auth/login` | Start a session |
| `POST /api/auth/logout` | End the current session |
| `GET /api/auth/me` | Get the current user; returns `{ "user": null }` without a session |
| `GET /api/auth/oauth` | Start GitHub OAuth |
| `GET /api/auth/oauth/callback` | Handle the GitHub OAuth callback |

Registration requires a password between 10 and 64 characters long. Login failures use the same `INVALID_CREDENTIALS` response for an unknown email and a wrong password. Login is limited to five attempts per minute for each IP and normalized email combination.
Username only allows characters a-z 0-9 and '_'

OAuth uses a `state` value to protect against CSRF. If a GitHub email already belongs to an account with a password, do not link the accounts automatically; ask the user to sign in with that account.

Account and profile routes:

| Method and route | Purpose |
| --- | --- |
| `GET /api/users/:username` | Read a public profile |
| `PATCH /api/users/me` | Update the current user's profile |
| `PUT /api/users/me/email` | Change email; requires the current password |
| `PUT /api/users/me/password` | Change password; requires the current password |
| `PUT /api/users/me/avatar` | Upload an avatar |
| `DELETE /api/users/me/avatar` | Remove the avatar |

Avatar uploads accept PNG, JPEG, or WebP up to 2 MB. The server validates and converts the image to a 256 × 256 WebP with a generated filename.

The exact request and response fields for registration, profile editing, email/password changes, and OAuth errors must be agreed between frontend and backend before implementation.

## Timer

The app has focus sessions only: there are no break timers or focus categories. The user can configure a focus duration from 1 to 1440 minutes. The API carries the duration as integer seconds (`plannedSeconds`), from 60 through 86400.

The frontend calculates remaining time from `endsAt`; it must not rely on decrementing a counter every second. Closing the browser does not stop a session.

### Get the active timer

```http
GET /api/timer
```

Active timer response:

```json
{
  "timer": {
    "sessionId": "session-id",
    "startedAt": "2026-11-29T10:00:00.000Z",
    "endsAt": "2026-11-29T10:25:00.000Z",
    "plannedSeconds": 1500
  }
}
```

No active timer:

```json
{ "timer": null }
```

If the active timer has passed `endsAt`, the backend completes it before returning the response. The same rule applies before starting a new timer. Automatic completion must award XP and trigger the same notifications and socket updates as an explicit completion.

### Start a timer

```http
POST /api/timer/start
```

Request:

```json
{ "plannedSeconds": 1500 }
```

Successful response (`201`):

```json
{
  "timer": {
    "sessionId": "session-id",
    "startedAt": "2026-11-29T10:00:00.000Z",
    "endsAt": "2026-11-29T10:25:00.000Z",
    "plannedSeconds": 1500
  }
}
```

Errors:

- `400 INVALID_TIMER_DURATION`
- `409 TIMER_ALREADY_RUNNING`

Only one timer can be active per user. The database must enforce this too; checking in application code alone is not enough for simultaneous requests.

### Complete a timer

```http
POST /api/timer/complete
```

Request:

```json
{ "sessionId": "session-id" }
```

The server calculates the actual duration. The client does not send it.

Successful response (`200`):

```json
{
  "session": {
    "sessionId": "session-id",
    "status": "COMPLETED",
    "startedAt": "2026-11-29T10:00:00.000Z",
    "endedAt": "2026-11-29T10:25:00.000Z",
    "plannedSeconds": 1500,
    "actualSeconds": 1500
  },
  "xpEarned": 25
}
```

Focus sessions award one XP per whole minute, plus any achievement rewards. The server does not award XP for partial minutes.

Errors:

- `404 TIMER_NOT_FOUND`
- `409 TIMER_NOT_FINISHED`
- `409 TIMER_ALREADY_FINISHED`

The frontend calls this endpoint when the timer reaches zero. If a session already expired while the browser was closed, the backend completes it on the next `GET /api/timer` or `POST /api/timer/start`.

### Abandon a timer

```http
POST /api/timer/abandon
```

Request:

```json
{ "sessionId": "session-id" }
```

Successful response (`200`):

```json
{
  "session": {
    "sessionId": "session-id",
    "status": "ABANDONED",
    "startedAt": "2026-11-29T10:00:00.000Z",
    "endedAt": "2026-11-29T10:08:00.000Z",
    "plannedSeconds": 1500,
    "actualSeconds": 480
  },
  "xpEarned": 8
}
```

Abandoned focus sessions are saved for statistics and award one XP per whole minute. `actualSeconds` is calculated by the server and cannot exceed `plannedSeconds`.

Errors:

- `404 TIMER_NOT_FOUND`
- `409 TIMER_ALREADY_FINISHED`

## Tasks

Users can only read and change their own tasks.

### List tasks

```http
GET /api/tasks
```

Response:

```json
{
  "tasks": [
    {
      "id": "task-id",
      "title": "Review the API contract",
      "done": false,
      "doneAt": null,
      "position": 0,
      "createdAt": "2026-11-29T10:00:00.000Z",
      "updatedAt": "2026-11-29T10:00:00.000Z"
    }
  ]
}
```

### Create a task

```http
POST /api/tasks
```

Request:

```json
{ "title": "Review the API contract" }
```

Successful response (`201`):

```json
{
  "task": {
    "id": "task-id",
    "title": "Review the API contract",
    "done": false,
    "doneAt": null,
    "position": 0,
    "createdAt": "2026-11-29T10:00:00.000Z",
    "updatedAt": "2026-11-29T10:00:00.000Z"
  }
}
```

### Edit or complete a task

```http
PATCH /api/tasks/:id
```

The request can contain one or more fields:

```json
{
  "title": "Finish the API contract",
  "done": true
}
```

Successful response (`200`):

```json
{ "task": { "...": "the updated task" } }
```

The server sets `doneAt` when `done` changes to `true`, and clears it when `done` changes to `false`.

### Delete a task

```http
DELETE /api/tasks/:id
```

Successful response: `204`, no response body.

Task errors:

- `400 INVALID_TASK`
- `404 TASK_NOT_FOUND`

## Friends

User search is paginated from the start:

```http
GET /api/users/search?q=&page=&limit=
```

Friend routes:

| Method and route | Purpose |
| --- | --- |
| `GET /api/friends` | List friends and pending requests |
| `POST /api/friends/requests` | Send a friend request |
| `POST /api/friends/requests/:id/accept` | Accept a request |
| `DELETE /api/friends/requests/:id` | Reject or cancel a request |
| `DELETE /api/friends/:userId` | Remove a friendship |

The UI uses one “Add friend” action that reflects the relationship state: Add → Pending → Friends. A pending request can be accepted from its notification or by using the add action on the requester's profile. Crossed requests result in an accepted friendship. Either friend can remove the friendship.

The exact request/response fields and error codes for friend routes are not specified here yet. Frontend and backend must agree on them before implementation.

## Activity calendar and leaderboard

The activity calendar is available on the dashboard and profiles. The API exposes the heatmap:

```http
GET /api/stats/heatmap?username=
```

If `username` is omitted, return the authenticated user's calendar; otherwise, return the requested public profile's calendar, subject to privacy rules. The response shape must be agreed before implementation.

The leaderboard is global, ordered by level descending and then XP descending:

```http
GET /api/leaderboard?page=&limit=
```

The exact response fields and pagination defaults/maximums must be agreed between frontend and backend before implementation.

## Notifications

A notification is saved for its recipient. Socket delivery is only the real-time notification; saved notifications must remain available when the recipient is offline.

### List notifications

```http
GET /api/notifications?limit=20&cursor=...
```

`limit` is optional and defaults to 20. Maximum: 50. `cursor` is optional and comes from the previous response.

Response:

```json
{
  "notifications": [
    {
      "id": "notification-id",
      "type": "TASK_COMPLETED",
      "data": { "taskId": "task-id" },
      "createdAt": "2026-11-29T10:20:00.000Z",
      "readAt": null
    }
  ],
  "nextCursor": null
}
```

### Mark notifications as read

```http
POST /api/notifications/read
```

Request:

```json
{ "ids": ["notification-id"] }
```

Successful response:

```json
{ "updatedCount": 1 }
```

Marking a notification as read does not create another notification.

## GDPR

| Method and route | Purpose |
| --- | --- |
| `GET /api/me/data` | View the current user's stored data |
| `POST /api/me/export` | Request a data export |
| `POST /api/me/delete-request` | Request account deletion by email |
| `POST /api/me/delete-confirm` | Confirm deletion using the emailed token |

Deletion links are single-use and valid for one hour. The request and response payloads for these endpoints must be agreed before implementation.

## Socket events

The socket connection uses the logged-in session. Each user joins `user:<id>`. Private events are sent only to that user's room. Presence updates are sent only to friends. The public leaderboard update is broadcast to all connected clients.

| Direction | Event | Destination | When |
| --- | --- | --- | --- |
| Server → client | `presence:update` | Friends' rooms | A friend connects, disconnects, or starts/ends a focus session |
| Server → client | `notification:new` | Recipient's room | A notification is saved |
| Server → client | `timer:sync` | User's other tabs | The user's timer starts, completes, or is abandoned |
| Server → client | `leaderboard:update` | All connected clients | Any user levels up |

`presence:update` payload:

```json
{
  "userId": "user-id",
  "status": "FOCUSING",
  "endsAt": "2026-11-29T10:25:00.000Z"
}
```

Possible statuses: `OFFLINE`, `ONLINE`, `FOCUSING`. `endsAt` is `null` unless the status is `FOCUSING`.

`timer:sync` payload:

```json
{
  "timer": {
    "sessionId": "session-id",
    "startedAt": "2026-11-29T10:00:00.000Z",
    "endsAt": "2026-11-29T10:25:00.000Z",
    "plannedSeconds": 1500
  }
}
```

The `timer` field is `null` when the user has no active timer. The server emits the event to that user's other connected tabs when the timer starts, completes, or is abandoned.

The `leaderboard:update` payload is not defined yet. The initial proposal is for it to be an invalidation event; clients refetch the paginated leaderboard. Agree on its exact payload before implementing it.

## Error codes

All API errors use the same response shape:

```json
{ "error": "ERROR_CODE" }
```

The frontend translates the code. The backend must not return translated user-facing messages in this response.

| Status | Code | Meaning |
| --- | --- | --- |
| 400 | `INVALID_REQUEST` | Invalid body, query, or route parameter without a more specific code |
| 400 | `INVALID_TIMER_DURATION` | Timer duration is outside 60–86400 seconds |
| 400 | `INVALID_TASK` | Task data is invalid |
| 400 | `INVALID_NOTIFICATION` | Notification request is invalid |
| 401 | `UNAUTHENTICATED` | A route requires a session, but none is valid |
| 401 | `INVALID_CREDENTIALS` | Login failed; does not reveal whether the email exists |
| 403 | `FORBIDDEN` | The logged-in user cannot perform this action |
| 404 | `RESOURCE_NOT_FOUND` | Resource is unavailable, when no more specific code applies |
| 404 | `TIMER_NOT_FOUND` | Timer session does not exist or belongs to another user |
| 404 | `TASK_NOT_FOUND` | Task does not exist or belongs to another user |
| 409 | `TIMER_ALREADY_RUNNING` | User already has an active timer |
| 409 | `TIMER_NOT_FINISHED` | User tried to complete a timer before its end time |
| 409 | `TIMER_ALREADY_FINISHED` | User tried to complete or abandon a finished session |
| 429 | `RATE_LIMITED` | Too many requests in the time period |
| 500 | `INTERNAL_ERROR` | Unexpected server error; do not include internal details |

Use the most specific applicable error code. Friendship and account-specific error codes still need to be agreed and added here before those routes are implemented.