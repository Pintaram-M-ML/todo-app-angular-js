# Angular Todo App

A Todo application built with **Angular 21** - migrated from the React Todo App ([kabirbaidhya/react-todo-app](https://github.com/kabirbaidhya/react-todo-app)).

![Todo App Screenshot](https://img.shields.io/badge/Angular-21.1.0-red?logo=angular)

## 📋 Features

- ✅ Add new todos
- ✅ Toggle todo completion
- ✅ Filter todos (All, Active, Completed)
- ✅ Search todos
- ✅ Keyboard shortcuts (`/` for search, `N` for new, `Esc` to cancel)
- ✅ Responsive design with Bootstrap 3

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your system:

| Software | Version | Download Link |
|----------|---------|---------------|
| **Node.js** | v18.x or higher | [nodejs.org](https://nodejs.org/) |
| **npm** | v9.x or higher | Comes with Node.js |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/todo-app-angular-chatgpt.git
```

### Step 2: Navigate to Project Directory

```bash
cd todo-app-angular-chatgpt
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm start
```

### Step 5: Open in Browser

Open your browser and navigate to:

```
http://localhost:4200/
```

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server at `http://localhost:4200/` |
| `npm run build` | Build for production (output in `dist/` folder) |
| `npm run watch` | Build and watch for changes |
| `npm test` | Run unit tests with Vitest |
| `npm run serve:ssr:todo-app-angular-chatgpt` | Serve SSR build |

---

## 🏗️ Project Architecture

The project follows a **9-layer architecture**:

```
src/
├── main.ts                          # Bootstrap / Entry Layer
├── main.server.ts                   # Server-side rendering entry
├── index.html                       # HTML template
├── styles.css                       # Global styles
└── app/
    ├── assets/                      # 1. Assets Layer
    │   ├── images/                  #    - SVG icons
    │   ├── style/                   #    - CSS styles
    │   └── text/                    #    - Text constants
    ├── util/                        # 2. Utility Layer
    │   └── common.ts                #    - Helper functions
    ├── services/                    # 3. Service Layer
    │   ├── todo.ts                  #    - Todo CRUD operations
    │   ├── filter.ts                #    - Filter logic
    │   └── mode.ts                  #    - Mode management
    └── components/
        ├── ui/                      # 4. UI Components Layer
        │   ├── header.component.ts
        │   ├── footer.component.ts
        │   ├── todo-list.component.ts
        │   ├── todo-item.component.ts
        │   ├── check-box.component.ts
        │   ├── filter.component.ts
        │   ├── filtered-list.component.ts
        │   ├── input-box.component.ts
        │   ├── input-wrapper.component.ts
        │   ├── search-box.component.ts
        │   ├── button-wrapper.component.ts
        │   └── info.component.ts
        └── wrappers/                # 5-8. Wrapper/Container/HOC/Event Layers
            ├── app.component.ts
            ├── state-provider.component.ts
            └── key-stroke-handler.component.ts
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `/` | Activate search mode |
| `N` | Activate create/add mode |
| `Esc` | Cancel current mode |

---

## 🛠️ Tech Stack

- **Framework**: Angular 21.1.0
- **Language**: TypeScript 5.9
- **Styling**: Bootstrap 3.3.7 + Custom CSS
- **Build Tool**: Angular CLI / Vite
- **SSR**: Angular SSR

---

## 🔧 Troubleshooting

### Error: `ng: command not found`

Install Angular CLI globally:
```bash
npm install -g @angular/cli
```

### Error: Node version mismatch

Check your Node.js version:
```bash
node --version
```
Required: v18.x or higher

### Port 4200 already in use

Use a different port:
```bash
ng serve --port 4300
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Credits

- Original React App: [kabirbaidhya/react-todo-app](https://github.com/kabirbaidhya/react-todo-app)
- Migrated to Angular by: Your Name
