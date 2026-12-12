Scenario
An online learning platform needs a Learning Workspace. A learner can browse courses, save courses to a personal list, enroll in courses, and see the same learner information in the header, course catalogue, and profile area. The application has multiple distant components that need access to shared data.

Build the application in two stages: first use Context API for a focused global concern, then use Redux Toolkit for the main application state.

Tasks
Part A — Theory and reasoning
Explain local state versus global state. Give examples of data that should remain local and data that may need to be shared.
What is prop drilling? Explain how lifting state up and Context API address different levels of the problem.
Explain how createContext, a Provider, and useContext work together.
What are the limitations of using Context as the only state-management solution in a large application?
Explain Redux's unidirectional data flow using the terms store, action, reducer, and dispatch.
What problems does Redux Toolkit solve compared with writing Redux logic manually?
Explain the purpose of configureStore and createSlice.
Explain how useSelector and useDispatch are used in a React component.
Compare Context API and Redux Toolkit. Give a reasoned example of when you would choose each.
Part B — Build the application
Create these main areas:

App: configures providers and the application layout.
Header: displays the learner name and the number of saved courses.
CourseCatalogue: displays available courses and enrollment actions.
CourseCard: displays one course and its actions.
SavedCourses: displays the learner's saved courses.
LearnerProfile: displays and updates learner preferences.
Stage 1 — Context API
Create a LearnerContext with a Provider.
Store the learner's display name and preferred learning mode in the context.
Read and update these values in Header and LearnerProfile using useContext.
Do not pass learner details through every intermediate component.
Keep temporary UI state, such as whether a profile edit panel is open, local to the component.
Stage 2 — Redux Toolkit
Configure a Redux store using configureStore.
Create a courses slice using createSlice.
Include actions to save a course, remove a saved course, enroll in a course, and clear the saved list.
Use useDispatch to dispatch these actions from CourseCard and SavedCourses.
Use useSelector to read the catalogue, saved course IDs, and enrolled course IDs.
Show the saved-course count in Header and keep it synchronized with SavedCourses.
Prevent duplicate saved entries and duplicate enrollments.
Keep derived values, such as saved-course count, derived from the store rather than maintaining duplicate state.
Add a reset action for development/testing and demonstrate the state returning to its initial value.
Part C — Architecture and debugging
Draw or describe the data flow from a button click in CourseCard through dispatch, the slice reducer, store update, and the resulting UI update.
Identify which data is managed by Context, which data is managed by Redux, and which data remains local.
Explain what would happen if the same saved-course list were stored independently in both Context and Redux.
Describe how you would split the Redux state if the platform later added notifications and payment information.
Explain why a reducer should not directly mutate state in traditional Redux, and how Redux Toolkit's Immer integration makes reducer code easier to write while preserving immutable updates.
Deliverables
Source code in a Git repository.
A README with setup instructions, a component tree, and a state ownership table.
A diagram or written sequence showing the Redux action-to-UI flow.
Screenshots showing a course being saved, removed, and enrolled, plus the shared header count updating.
A short screen recording demonstrating the Context profile update and Redux interactions.