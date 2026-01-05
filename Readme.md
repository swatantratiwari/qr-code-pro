# QR Gen Pro

## Setup Instructions

Run the following commands in your terminal to set up the project:

```bash
# 1. Create project
npm create vite@latest qr-gen-pro -- --template react-ts
cd qr-gen-pro

# 2. Install dependencies
npm install qrcode.react lucide-react

# 3. Run development server
npm run dev
```

Note: Tailwind CSS is loaded via CDN for immediate usage without build configuration, as per project constraints. In a production environment, install tailwindcss via npm.
