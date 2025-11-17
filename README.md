**Project Overview**

This is a small Java + web client project named `weather_app` that demonstrates a simple backend (Java, Maven) and a static client (HTML/CSS/JS) in the `client/` folder.

**Repository Structure**

- `pom.xml`: Maven build file for the Java backend.
- `src/main/java/org/example/`: Java source files for the backend.
  - `Wserver.java`: Main server class (entry point).
  - `Wendpoint.java`: WebSocket endpoint implementation.
  - `Wthread.java`: Helper thread(s) for server tasks.
- `client/`: Static web client files.
  - `main.html`: Main client HTML file.
  - `main.js`: Client JS logic.
  - `main.css`: Client styles.
- `target/`, `generated-sources/`: Build outputs (ignored in VCS).

**Prerequisites**

- Java JDK 11+ installed and on `PATH`.
- Maven installed (`mvn` available) or use an IDE (IntelliJ, Eclipse) that supports Maven.
- A modern web browser for the client.
- (Optional) `python` or `npx` if you prefer a local static HTTP server for the client.

**Build & Run (Backend)**

1. Build the project with Maven:

```powershell
mvn clean package
```

2. Run the Java server using the Maven Exec plugin (works even if no runnable JAR is configured):

```powershell
mvn -DskipTests exec:java -Dexec.mainClass="org.example.Wserver"
```

Alternatively, run from your IDE by launching the `org.example.Wserver` class.

Notes:
- The server includes a WebSocket endpoint (see `org.example.Wendpoint`). Check the source to find the URI path used by the endpoint (e.g., `/your-endpoint-path`).

**Run (Client)**

The client is static HTML/CSS/JS in the `client/` folder. You can open `client/main.html` directly in a browser, but for WebSocket and XHR behavior it's better to serve it over HTTP.

Quick ways to serve the client folder:

```powershell
# Using Python (if installed)
python -m http.server 8000 --directory client

# Or using npm's http-server (no install required via npx)
npx http-server client -p 8000
```

Then open `http://localhost:8000/main.html` in your browser.

**Connecting Client and Backend**

- By default, the backend typically listens on port 8080 when using embedded servers. Check `Wserver.java` for the configured port.
- The client should connect to the WebSocket endpoint URL implemented in `Wendpoint.java`. Update `client/main.js` if you need to change the `ws://` URL or port.

**Development Tips**

- If you change Java sources, re-run `mvn package` (or let your IDE rebuild) and restart the backend.
- When testing client/backend interactions, use the browser console to view errors and ensure the JS connects to the correct WebSocket URL.

**Troubleshooting**

- Port in use: change the server port in `Wserver.java` or free the port.
- WebSocket connection refused: verify the backend is running, check the endpoint path in `Wendpoint.java`, and ensure client uses matching `ws://` URL and port.

**Contributing**

- Open an issue for bugs or feature requests.
- For code contributions, fork, create a feature branch, and submit a pull request with a brief description of changes.

**License**

This repository does not include a license file. Add a `LICENSE` if you plan to make the project public and want to specify usage terms.

---

If you'd like, I can:
- add a small `README` badge, or
- detect the actual WebSocket endpoint path and port from the source and update the run instructions to be exact.
