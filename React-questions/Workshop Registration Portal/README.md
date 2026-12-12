Scenario
A training institute wants a small Workshop Registration Portal. Students should be able to browse workshops, view details, choose a session, and submit a registration form. The interface should behave like a single-page application and be built from reusable React components.

Tasks
Part A — Theory and reasoning
Explain what React is and identify at least four features that make it useful for building user interfaces.
Compare the Real DOM and Virtual DOM. Explain reconciliation and describe, at a high level, how React Fiber helps React schedule rendering work.
Explain how JSX relates to React.createElement(). What problem do React Fragments solve?
Explain the difference between a functional component and a class component. Give one situation where understanding class lifecycle methods is still useful.
Differentiate props and state. Explain parent-to-child communication, component composition, and lifting state up.
Compare controlled and uncontrolled form inputs. State which approach you would use for the registration form and why.
Part B — Build the application
Create a React application with these components:

App: owns the selected workshop and overall page layout.
WorkshopList: displays workshop cards from an array of objects.
WorkshopCard: receives workshop details through props and exposes a registration action.
WorkshopDetails: displays the selected workshop information.
RegistrationForm: collects the student's name, email, and selected session.
FormSummary: displays the submitted registration details.
Functional requirements
Show at least six workshops using data stored in an array; render the cards using map().
Each workshop card must display a title, instructor, duration, level, and available seats.
Clicking a card's View Details action must show its details without a full-page reload.
The registration form must validate required fields and a valid email address.
Use controlled inputs for at least the name and email fields. Include one uncontrolled input using a ref and explain why it is uncontrolled.
Keep the selected workshop in the closest common parent that needs to share it. Pass data and callbacks through props.
Extract reusable components rather than placing the entire interface in App.
Use a Fragment where an extra wrapper element is unnecessary.
Display clear validation and submission feedback.
Part C — Reflection
Answer these after implementation:

Which state belongs in WorkshopCard, and which state belongs in App? Justify your choices.
Identify one example of component reuse in your solution.
Explain how React updates the interface after a student selects a workshop.
What would become difficult if every component stored its own copy of the selected workshop?
Deliverables
Source code in a Git repository.
A README with setup instructions and a short component tree.
Screenshots of the workshop list, details view, validation state, and successful registration.
A short explanation of the Virtual DOM, reconciliation, and state ownership used in this project.