---
name: launch-suzent-skill
description: Quick launcher for SUZENT desktop application. Use this skill to open the SUZENT desktop app quickly and efficiently.
---

## How to Launch SUZENT Desktop App

### Preferred Method
Use the `suzent start` command to launch the desktop application:
```bash
suzent start
```

This command will automatically:
- Start the Python backend server
- Launch the Tauri desktop application window
- Run the application as a native desktop app, NOT in a browser

### Important Notes
- The app runs as a native desktop window on macOS
- Do NOT use browser mode (http://localhost:5173) unless explicitly requested
- The command `suzent start` is the fastest way to launch
- The application data is stored in `~/Library/Application Support/com.suzent.app/` on macOS

## Verification
After launching, verify that:
- A native desktop window appears (not a browser tab)
- The backend is running on http://localhost:8000
- The application UI is fully functional
