# Barcode Scanner GUI

A Vue.js-based graphical user interface for barcode scanning, with Electron integration for desktop applications.

---

## Project Setup

To set up the project, install the required dependencies:

```bash
npm install
```

---

## Development

### Compiles and Hot-Reloads for Development

To start the development server with hot-reloading:

```bash
npm run serve
```

The app will be available at `http://localhost:8012` (or the port specified in your `.env` file).

---

## Production

### Compiles and Minifies for Production

To build the Vue.js app for production:

```bash
npm run build:vue
```

The production-ready files will be available in the `dist` folder.

---

## Electron Build

### Build the Electron App

To build the Electron desktop application:

```bash
npm run build:electron
```

The packaged Electron app will be available in the `dist_electron` folder.

### Combined Build (Vue + Electron)

To build both the Vue.js app and the Electron app in one step:

```bash
npm run build
```

---

## Running the Electron App

### Start Electron in Development Mode

To run the Electron app in development mode:

```bash
npm run start:electron
```

---

## Environment Variables

### `.env` File

The project uses environment variables for configuration. Create a `.env` file in the root directory with the following variables:

```properties
VUE_APP_WEBSOCKET_URL=http://localhost:8011
VUE_APP_PORT=8012
```

- `VUE_APP_WEBSOCKET_URL`: The WebSocket server URL.
- `VUE_APP_PORT`: The port for the development server.

---

## Important Notes

1. **Node.js Version**:
   - The project is tested with **Node.js 18.x** (LTS). Using Node.js 20+ may cause issues with some dependencies.

2. **TypeScript**:
   - The project uses TypeScript `~4.9.5`. Ensure compatibility with your Node.js version.

3. **Electron Builder**:
   - The Electron app is packaged using `electron-builder`. The output is configured for Windows (`nsis`), macOS (`dmg`), and Linux (`AppImage`).

4. **Permissions**:
   - If you encounter permission issues during the Electron build process, try running the command as an administrator or clearing the Electron Builder cache:
     ```bash
     rmdir /s /q "%LOCALAPPDATA%\electron-builder\Cache"
     ```

5. **ESLint Warnings**:
   - The project uses ESLint for linting. To suppress `console` warnings during the build, you can disable the `no-console` rule in `.eslintrc.js`:
     ```javascript
     module.exports = {
       rules: {
         'no-console': 'off',
       },
     };
     ```

6. **Build Cache**:
   - If you encounter build issues, try running the build command with the `--no-cache` flag:
     ```bash
     npm run build:vue -- --no-cache
     ```

7. **Electron Cache**:
   - If the Electron build fails, clear the cache and retry:
     ```bash
     rmdir /s /q "%LOCALAPPDATA%\electron-builder\Cache"
     ```

8. **Antivirus**:
   - Some antivirus software may block the Electron build process. Temporarily disable antivirus or add an exception for the project directory.

---

## Dependencies

### Key Dependencies

- **Vue.js**: ^3.2.13
- **Electron**: ^35.1.3
- **Axios**: ^1.8.1
- **Bootstrap**: ^5.3.3
- **SockJS**: ^1.6.1
- **STOMP.js**: ^7.0.0

### Dev Dependencies

- **TypeScript**: ~4.9.5
- **Electron Builder**: ^26.0.12
- **ESLint**: ^8.57.1
- **Prettier**: ^2.4.1

---

## License

This project is licensed under the MIT License.
