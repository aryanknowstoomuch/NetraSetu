# NetraSetu - Bridging Communication for All

An accessible web application that helps differently-abled users communicate effectively by converting text to voice and voice to text.

## Features

- **Text-to-Voice**: Type text and hear it spoken aloud (for visually impaired users)
- **Voice-to-Text**: Speak and see your words transcribed (for hearing impaired users)
- **Interaction History**: View and track all your interactions with the system
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- HTML5
- CSS3 (with modern gradients and animations)
- TypeScript
- Web Speech API (speechSynthesis and SpeechRecognition)

### Backend
- Java 17
- Spring Boot 3.2.0
- H2 Database (in-memory)
- REST API

## Project Structure

```
netrasetu/
├── backend/
│   ├── src/main/java/com/netrasetu/
│   │   ├── controller/
│   │   │   └── LogController.java
│   │   ├── dto/
│   │   │   └── LogEntryDTO.java
│   │   ├── model/
│   │   │   └── LogEntry.java
│   │   ├── repository/
│   │   │   └── LogEntryRepository.java
│   │   ├── service/
│   │   │   └── LogService.java
│   │   └── NetraSetuApplication.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
└── frontend/
    ├── index.html (login page)
    ├── dashboard.html (main application)
    ├── login.css
    ├── login.js
    ├── style.css
    ├── script.ts
    ├── script.js (compiled)
    └── tsconfig.json
```

## Prerequisites

- Java 17 or higher
- Node.js (for TypeScript compilation and HTTP server)
- Modern web browser (Chrome, Edge, Firefox, Safari)

## Quick Start (Windows)

### Automated Setup

1. **Build the Backend**:
   ```cmd
   build-backend.cmd
   ```

2. **Build the Frontend**:
   ```cmd
   build-frontend.cmd
   ```

3. **Start the Backend** (in one terminal):
   ```cmd
   start-backend.cmd
   ```
   The backend will start on `http://localhost:8082`

4. **Start the Frontend** (in another terminal):
   ```cmd
   start-frontend.cmd
   ```
   The frontend will be available at `http://localhost:3000`

5. Open your browser and navigate to `http://localhost:3000`
   - You'll see a login page - enter any username and password to sign in
   - After signing in, you'll be redirected to the dashboard

## Setup Instructions (Manual)

### 1. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project using Maven Wrapper:
```bash
mvnw.cmd clean package -DskipTests
```

3. Run the Spring Boot application:
```bash
java -jar target/netrasetu-1.0.0.jar
```

The backend will start on `http://localhost:8082`

### 2. Frontend Setup

1. Install TypeScript globally (if not already installed):
```bash
npm install -g typescript
```

2. Navigate to the frontend directory and compile TypeScript:
```bash
cd frontend
tsc
```

3. Start a local HTTP server:
```bash
npx http-server -p 3000 -c-1
```

4. Open your browser and navigate to `http://localhost:3000`
   - You'll see a login page - enter any username and password to sign in
   - After signing in, you'll be redirected to the dashboard

### 3. Using the Application

**Sign In:**
- Navigate to `http://localhost:3000`
- Enter any username and password (no authentication required)
- Click "Sign In" to access the dashboard

1. **Text-to-Voice**:
   - Type your text in the text area
   - Click the "Speak" button
   - The text will be read aloud

2. **Voice-to-Text**:
   - Click the "Record" button
   - Speak into your microphone
   - Your speech will be transcribed in real-time
   - Click "Stop Recording" when done

3. **View History**:
   - Click "Refresh" in the History section
   - See all your interactions with timestamps

## API Endpoints

- `POST /api/logs` - Create a new log entry
- `GET /api/logs` - Retrieve all log entries

## Browser Compatibility

- **Speech Synthesis**: Supported in Chrome, Firefox, Safari, Edge
- **Speech Recognition**: 
  - Chrome/Edge: Supported
  - Firefox: Not supported natively
  - Safari: Not supported natively

## Accessibility Features

- High contrast colors
- Clear button labels
- Status messages for user feedback
- Keyboard navigation support

## Troubleshooting

### Microphone not working
- Ensure microphone permissions are granted in your browser
- Check your system's microphone settings

### Speech recognition not working
- Use Chrome or Edge browser for best results
- Ensure a stable internet connection (for some recognition engines)

### Backend connection errors
- Verify the backend is running on port 8082
- Check for CORS issues in browser console
- Ensure both frontend and backend are running
- Frontend should be served from a web server (not file:// protocol)

## Development

### Building the Backend
```bash
cd backend
mvn clean package
java -jar target/netrasetu-1.0.0.jar
```

### Compiling TypeScript
```bash
cd frontend
tsc --watch  # Automatically recompiles on file changes
```

## License

This project is created for educational purposes.

## Contributing

Feel free to submit issues and enhancement requests!
