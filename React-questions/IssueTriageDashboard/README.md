Scenario
A support team needs an Issue Triage Dashboard. Agents can filter incoming issues, inspect an issue, assign it to themselves, and track how long the dashboard has been open. The dashboard receives changing data and must avoid unnecessary renders, stale values, and leaked timers or event listeners.

Tasks
Part A — Theory and reasoning
What are React Hooks? Explain the Rules of Hooks and why Hooks must be called consistently.
Explain useState and useReducer. When is a reducer a clearer choice than several independent state variables?
Explain useEffect's setup, dependency array, and cleanup behavior. Relate these to mounting, updating, and unmounting.
Compare useEffect and useLayoutEffect. Give an example where layout measurement may need to happen before the browser paints.
Explain useRef and how it differs from state. Describe a practical use for storing a timer ID.
Explain stale closures. Why can an interval callback read an old state value, and how can a functional state update or correct dependencies help?
Explain state batching and why code should not assume that a state setter immediately changes the current render's value.
Compare useMemo and useCallback. Explain why memoization should solve a measured problem rather than be added everywhere.
What is a custom Hook? Identify reusable behavior from this dashboard that could become a custom Hook.
Part B — Build the dashboard
Create these components and Hooks:

IssueDashboard: coordinates filters, issue selection, and dashboard layout.
IssueFilters: filters by status, priority, and search text.
IssueList: displays matching issues.
IssueDetails: shows the selected issue and assignment controls.
ActivityTimer: displays elapsed time since the dashboard was opened.
useIssues: a custom Hook that owns issue loading and issue-related state.
useElapsedTime: a custom Hook that tracks elapsed seconds and cleans up its timer.
Functional requirements
Start with at least eight issue records containing id, title, description, status, priority, and assignee.
Filter issues by status and priority, and search by title. Filters must work together.
Store related issue transitions in useReducer. Include actions to assign an issue, change its status, and reset filters.
Use useEffect to synchronize a document title with the selected issue. Restore the default title during cleanup or when the selected issue changes.
Implement ActivityTimer with an interval. Ensure the timer is cleaned up when the component unmounts.
Use useRef to hold the timer identifier or focus the search input when the dashboard loads.
Demonstrate a stale-closure bug in a short commented example or README explanation, then show the corrected implementation.
Use useMemo for a derived value only if it avoids repeating a meaningful filtering or sorting calculation.
Use useCallback for a callback passed to a memoized child only where stable identity is useful. Explain the reason.
Use useLayoutEffect for a small, justified layout measurement (for example, measuring a panel before positioning a tooltip). If your design does not need layout measurement, provide a separate minimal demonstration component and explain why ordinary useEffect is preferable for most effects.
Ensure every effect has appropriate dependencies and cleanup where needed.
Part C — Debugging questions
For each situation, explain the cause and provide a correction:

An interval continues running after ActivityTimer is removed.
A search effect runs on every render even when the search text has not changed.
A callback always reports the initial value of a state variable.
A component stores both filteredIssues and issues in state, but they sometimes disagree.
A developer adds useMemo to every variable and the code becomes harder to understand.
Deliverables
Source code in a Git repository.
A README containing the reducer action design and custom Hook API.
A short screen recording demonstrating filters, issue assignment, status updates, and timer cleanup.
A debugging note explaining the stale-closure example and the dependency choices for each effect.