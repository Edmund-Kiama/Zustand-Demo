# 🚀 Zustand Demo App

A beginner-friendly React application demonstrating **state management with Zustand**.
This project showcases how to create a global store and share state between components with minimal setup and clean code.

---

## 📌 Table of Contents

- [🚀 Zustand Demo App](#-zustand-demo-app)
  - [📌 Table of Contents](#-table-of-contents)
  - [📖 About the Project](#-about-the-project)
  - [⚡ Why Zustand?](#-why-zustand)
  - [🗂 Project Structure](#-project-structure)
  - [🛠 Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
    - [Running the App](#running-the-app)
  - [🎮 Usage](#-usage)
  - [📂 Code Walkthrough](#-code-walkthrough)
    - [1. Store (Global State)](#1-store-global-state)
    - [2. Component (Using the Store)](#2-component-using-the-store)
    - [3. Main Application](#3-main-application)
  - [📸 Screenshots](#-screenshots)
  - [⚖ Comparison with Other State Libraries](#-comparison-with-other-state-libraries)
  - [🤝 Contributing](#-contributing)
  - [📜 License](#-license)
  - [🌟 Acknowledgements](#-acknowledgements)

---

## 📖 About the Project

This is a **simple counter app** built with React and Zustand.
It demonstrates how to:

- Create a Zustand store (`counterStore.js`)
- Use global state across React components (`Counter.js`)
- Update and read state without prop-drilling
- Keep code clean and beginner-friendly

Perfect for developers who want to **learn Zustand basics quickly**.

---

## ⚡ Why Zustand?

Zustand is a **modern and lightweight** state management library for React.

- ✅ **Simple** — no boilerplate code like Redux
- ✅ **Global State** — share data across components easily
- ✅ **Minimal** — one store, clear logic, less code
- ✅ **Fast** — used in high-performance apps (e.g., 3D apps with React Three Fiber)

---

## 🗂 Project Structure

```
zustand-demo/
├── src/
│   ├── store/
│   │   └── counterStore.js      # Zustand store (global state)
│   ├── components/
│   │   └── Counter.js           # Counter component using the store
│   ├── App.js                   # Main application
│   └── main.js                  # Entry point for React
├── package.json
└── index.html
```

---

## 🛠 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or above recommended)
- npm (comes with Node.js) or yarn

Check installation:

```bash
node -v
npm -v
```

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/zustand-demo.git
cd zustand-demo
```

2. Install dependencies:

```bash
npm install
```

### Running the App

Start the development server:

```bash
npm run dev
```

Open your browser at **[http://localhost:5173/](http://localhost:5173/)** (default Vite port).

---

## 🎮 Usage

The app provides a **Counter** with three actions:

- ➕ **Increase**: increments the count
- ➖ **Decrease**: decrements the count
- 🔄 **Reset**: resets count to 0

---

## 📂 Code Walkthrough

### 1. Store (Global State)

**`src/store/counterStore.js`**

```javascript
import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
  decrease: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

export default useCounterStore;
```

- `count`: state value
- `increase`, `decrease`, `reset`: state update functions

---

### 2. Component (Using the Store)

**`src/components/Counter.js`**

```javascript
import useCounterStore from "../store/counterStore";

function Counter() {
  const { count, increase, decrease, reset } = useCounterStore();

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h2>Counter: {count}</h2>
      <button onClick={increase}>➕ Increase</button>
      <button onClick={decrease}>➖ Decrease</button>
      <button onClick={reset}>🔄 Reset</button>
    </div>
  );
}

export default Counter;
```

---

### 3. Main Application

**`src/App.js`**

```javascript
import Counter from "./components/Counter";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>🚀 Zustand Demo App</h1>
      <Counter />
    </div>
  );
}

export default App;
```

---

## 📸 Screenshots

**App UI (example)**

```
🚀 Zustand Demo App

Counter: 0
[➕ Increase] [➖ Decrease] [🔄 Reset]
```

---

## ⚖ Comparison with Other State Libraries

- **Zustand vs Redux** → Zustand is simpler, no boilerplate, less configuration.
- **Zustand vs Recoil** → Zustand is store-based, Recoil uses atoms/selectors.
- **Zustand vs Jotai** → Zustand uses a central store, Jotai manages independent atoms.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch (`git checkout -b feature-branch`)
3. Commit your changes (`git commit -m "Add new feature"`)
4. Push to the branch (`git push origin feature-branch`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute it.

---

## 🌟 Acknowledgements

- [Zustand Documentation](https://docs.pmnd.rs/zustand/getting-started/introduction)
- [Vite](https://vitejs.dev/) for fast development
- Inspired by beginner React learners who want **simpler state management** 🚀
