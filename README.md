
# React Quiz App

A simple **Quiz Application** built with **React** demonstrating
1) **state management using `useReducer`** 
2) **data fetching using `useEffect`**.

---

## **Features**

* Fetches questions dynamically from a JSON server (`http://localhost:8000/questions`)
* Handles **loading**, **error**, and **ready** states for better UX
* Centralized state management with `useReducer`
* Component-based architecture with `Header` and `MainComponent`
* Styled with Tailwind CSS for quick, responsive layouts

---

## **Technologies Used**

* React (Functional Components)
* React Hooks (`useReducer`, `useEffect`)
* Tailwind CSS
* JSON Server (for mock API)

---

## **Getting Started**

### **1. Clone the repository**

```bash
git clone <your-repo-url>
cd react-quiz-app
```

### **2. Install dependencies**

```bash
npm install
```

### **3. Start JSON Server**

```bash
npx json-server --watch data/questions.json --port 8000
```

> Make sure your `questions.json` file is placed inside a `data` folder at the root of your project.

### **4. Run the React App**

```bash
npm start
```

The app will run at [http://localhost:3000](http://localhost:3000).

---

## **Project Structure**

```
src/
├── components/
│   ├── Header.jsx
│   └── MainComponent.jsx
├── App.jsx
└── index.js
data/
└── questions.json
```

---

## **How it Works**

### **1. useReducer**

The app uses `useReducer` to manage the state of questions and their status:

```javascript
const initialState = {
  questions: [],
  status: "loading", // 'loading' | 'error' | 'ready'
};

function reducer(state, action) {
  switch(action.type) {
    case "dataReceived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    default:
      throw new Error("Action unknown");
  }
}

const [state, dispatch] = useReducer(reducer, initialState);
```

**Explanation:**

* `state` holds the **current questions and status**.
* `dispatch` is used to send **actions** to the reducer.
* The reducer decides how to **update the state** based on action type.

---

### **2. useEffect**

`useEffect` fetches questions when the component mounts:

```javascript
useEffect(() => {
  fetch("http://localhost:8000/questions")
    .then(res => res.json())
    .then(data => dispatch({ type: "dataReceived", payload: data }))
    .catch(err => dispatch({ type: "dataFailed" }));
}, []);
```

**Explanation:**

* Runs **once** after the component mounts (`[]` dependency array).
* Fetches data from JSON server.
* Dispatches actions to update state:

  * `dataReceived` → Questions loaded successfully
  * `dataFailed` → Error occurred while fetching

---

