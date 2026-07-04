const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet({
    contentSecurityPolicy: false // Allow loading third-party fonts/icons easily on landing page
}));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// API Routes
app.use('/api/tasks', taskRoutes);

// Root Route - Serve Elegant Lavender API Landing Page
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TaskFlow API - Backend Service</title>
    <!-- Google Fonts: Outfit -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <!-- FontAwesome for Premium Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            /* Light Mode Variables */
            --bg-color: #f5f3ff;
            --card-bg: #ffffff;
            --primary-color: #8b5cf6;
            --primary-hover: #7c3aed;
            --secondary-color: #a78bfa;
            --accent-color: #c084fc;
            --text-primary: #1e1b4b;
            --text-secondary: #4f46e5;
            --text-muted: #6b7280;
            --border-color: #e9e3ff;
            --shadow-color: rgba(139, 92, 246, 0.08);
            --shadow: 0 10px 30px -10px var(--shadow-color), 0 1px 3px rgba(0,0,0,0.02);
            --success-color: #10b981;
            --border-radius: 16px;
            --font-family: 'Outfit', sans-serif;
        }

        [data-theme="dark"] {
            /* Dark Mode Variables */
            --bg-color: #0b0a0f;
            --card-bg: #16141f;
            --primary-color: #a78bfa;
            --primary-hover: #c084fc;
            --secondary-color: #c084fc;
            --accent-color: #d8b4fe;
            --text-primary: #f5f3ff;
            --text-secondary: #9d9ade;
            --text-muted: #6b699c;
            --border-color: #2d293d;
            --shadow-color: rgba(0, 0, 0, 0.4);
            --shadow: 0 10px 30px -10px var(--shadow-color), 0 1px 3px rgba(0,0,0,0.2);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: var(--font-family);
            background-color: var(--bg-color);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 2rem 1rem;
            transition: background-color 0.4s ease, color 0.4s ease;
        }

        .container {
            width: 100%;
            max-width: 600px;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
        }

        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .logo-icon {
            font-size: 1.8rem;
            color: var(--primary-color);
            background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .logo h1 {
            font-size: 1.8rem;
            font-weight: 700;
        }

        .logo-accent {
            font-weight: 300;
            color: var(--primary-color);
        }

        .theme-btn {
            background-color: var(--card-bg);
            border: 1px solid var(--border-color);
            color: var(--primary-color);
            width: 44px;
            height: 44px;
            border-radius: var(--border-radius);
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 1.2rem;
            box-shadow: var(--shadow);
            transition: all 0.3s;
        }

        .theme-btn:hover {
            transform: translateY(-2px);
            background-color: var(--bg-color);
        }

        .card {
            background-color: var(--card-bg);
            border: 1px solid var(--border-color);
            border-radius: var(--border-radius);
            padding: 1.75rem;
            box-shadow: var(--shadow);
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            transition: all 0.3s;
        }

        .status-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 1rem;
        }

        .status-badge {
            background-color: rgba(16, 185, 129, 0.1);
            color: var(--success-color);
            padding: 0.35rem 0.75rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.4rem;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            background-color: var(--success-color);
            border-radius: 50%;
            display: inline-block;
            box-shadow: 0 0 8px var(--success-color);
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        h2 {
            font-size: 1.2rem;
            font-weight: 600;
            margin-top: 0.5rem;
            color: var(--text-primary);
        }

        .endpoints-list {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
        }

        .endpoint-item {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            padding: 0.75rem;
            border-radius: 12px;
            background-color: var(--bg-color);
            border: 1px solid var(--border-color);
            font-size: 0.9rem;
        }

        .endpoint-meta {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .method {
            font-weight: 700;
            font-size: 0.75rem;
            padding: 0.2rem 0.5rem;
            border-radius: 6px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            min-width: 65px;
            text-align: center;
        }

        .method.get { background-color: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .method.post { background-color: rgba(16, 185, 129, 0.1); color: #10b981; }
        .method.put { background-color: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .method.delete { background-color: rgba(239, 68, 68, 0.1); color: #ef4444; }

        .path {
            font-family: monospace;
            font-weight: 600;
            color: var(--text-primary);
        }

        .desc {
            font-size: 0.85rem;
            color: var(--text-muted);
            margin-left: 0.25rem;
        }

        footer {
            text-align: center;
            font-size: 0.8rem;
            color: var(--text-muted);
            border-top: 1px solid var(--border-color);
            padding-top: 1rem;
            margin-top: 0.5rem;
        }

        .doc-link {
            color: var(--primary-color);
            text-decoration: none;
            font-weight: 500;
        }

        .doc-link:hover {
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <div class="logo">
                <span class="logo-icon"><i class="fa-solid fa-server"></i></span>
                <h1>TaskFlow <span class="logo-accent">API</span></h1>
            </div>
            <button id="theme-toggle" class="theme-btn" aria-label="Toggle Theme">
                <i class="fa-solid fa-moon"></i>
            </button>
        </header>

        <main class="card">
            <div class="status-row">
                <div>
                    <h2>Service Information</h2>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">Version 1.0.0</p>
                </div>
                <div class="status-badge">
                    <span class="status-dot"></span>
                    Running
                </div>
            </div>

            <h2>Available REST Endpoints</h2>
            <div class="endpoints-list">
                <div class="endpoint-item">
                    <div class="endpoint-meta">
                        <span class="method get">GET</span>
                        <span class="path">/api/tasks</span>
                    </div>
                    <span class="desc">Retrieve all tasks in the database</span>
                </div>
                <div class="endpoint-item">
                    <div class="endpoint-meta">
                        <span class="method get">GET</span>
                        <span class="path">/api/tasks/:id</span>
                    </div>
                    <span class="desc">Retrieve details of a single task by ID</span>
                </div>
                <div class="endpoint-item">
                    <div class="endpoint-meta">
                        <span class="method post">POST</span>
                        <span class="path">/api/tasks</span>
                    </div>
                    <span class="desc">Create a new task (expects: { "text": string })</span>
                </div>
                <div class="endpoint-item">
                    <div class="endpoint-meta">
                        <span class="method put">PUT</span>
                        <span class="path">/api/tasks/:id</span>
                    </div>
                    <span class="desc">Update task text and/or status (expects: { "text": string, "completed": boolean })</span>
                </div>
                <div class="endpoint-item">
                    <div class="endpoint-meta">
                        <span class="method delete">DELETE</span>
                        <span class="path">/api/tasks/:id</span>
                    </div>
                    <span class="desc">Remove a task from the system</span>
                </div>
            </div>

            <footer>
                <p>TaskFlow API &copy; 2026. View <a href="/api/tasks" class="doc-link" target="_blank">Tasks JSON</a> endpoint.</p>
            </footer>
        </main>
    </div>

    <script>
        const themeToggleBtn = document.getElementById('theme-toggle');
        
        // Initialize Theme from LocalStorage (if available)
        const savedTheme = localStorage.getItem('taskflow_api_theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('taskflow_api_theme', newTheme);
            updateThemeIcon(newTheme);
        });

        function updateThemeIcon(theme) {
            const icon = themeToggleBtn.querySelector('i');
            if (theme === 'dark') {
                icon.className = 'fa-solid fa-sun';
            } else {
                icon.className = 'fa-solid fa-moon';
            }
        }
    </script>
</body>
</html>
    `);
});

// 404 Route handler
app.use((req, res, next) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route '${req.originalUrl}' does not exist.`
    });
});

// Centralized Error Middleware
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`[Server Booted]: TaskFlow API running on http://localhost:${PORT}`);
});
