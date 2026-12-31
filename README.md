## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone https://github.com/lasinduaz/city-circuit-care.git
cd city-circuit-care
npm install
npm run dev
```

### Windows installation

Follow these steps in **PowerShell** or **Command Prompt**:

1. Install Node.js (LTS) and npm from <https://nodejs.org/>. Restart your terminal after installation.
2. Verify that Node.js and npm are available:

   ```powershell
   node --version
   npm --version
   ```

3. Clone the repository:

   ```powershell
   git clone https://github.com/lasinduaz/city-circuit-care.git
   cd city-circuit-care
   ```

4. Install the project dependencies:

   ```powershell
   npm install
   ```

5. Start the local development server:

   ```powershell
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:3000`). Press `Ctrl+C` to stop the server.

### macOS and Linux installation

1. Install Node.js (LTS) and npm, then verify the installation:

   ```sh
   node --version
   npm --version
   ```

2. Clone and enter the project:

   ```sh
   git clone https://github.com/lasinduaz/city-circuit-care.git
   cd city-circuit-care
   ```

3. Install dependencies and start the development server:

   ```sh
   npm install
   npm run dev
   ```

### Additional commands

```sh
npm run build     # Create a production build
npm run preview   # Preview the production build locally
npm test          # Run the test suite
npm run lint      # Check the codebase for lint errors


```
