"use strict";
// API Configuration
const API_BASE_URL = 'http://localhost:8082/api';
// Speech Synthesis Setup (Text-to-Voice)
const synth = window.speechSynthesis;
// Speech Recognition Setup (Voice-to-Text)
let recognition = null;
if ('webkitSpeechRecognition' in window) {
    recognition = new window.webkitSpeechRecognition();
}
else if ('SpeechRecognition' in window) {
    recognition = new window.SpeechRecognition();
}
// DOM Elements
const textInput = document.getElementById('textInput');
const textOutput = document.getElementById('textOutput');
const speakBtn = document.getElementById('speakBtn');
const stopBtn = document.getElementById('stopBtn');
const recordBtn = document.getElementById('recordBtn');
const stopRecordBtn = document.getElementById('stopRecordBtn');
const textVoiceStatus = document.getElementById('textVoiceStatus');
const voiceTextStatus = document.getElementById('voiceTextStatus');
const recordingStatus = document.getElementById('recordingStatus');
const historyContent = document.getElementById('historyContent');
const refreshHistoryBtn = document.getElementById('refreshHistoryBtn');
// State
let isRecording = false;
// Configure Speech Recognition
if (recognition) {
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onstart = () => {
        isRecording = true;
        recordingStatus.classList.add('active');
        recordingStatus.textContent = 'Recording...';
        recordBtn.disabled = true;
        stopRecordBtn.disabled = false;
        voiceTextStatus.textContent = '';
    };
    recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
                finalTranscript += transcript + ' ';
            }
            else {
                interimTranscript += transcript;
            }
        }
        textOutput.value = finalTranscript + interimTranscript;
        if (finalTranscript) {
            logAction('voice-to-text', finalTranscript.trim());
        }
    };
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        let errorMessage = 'Error: ' + event.error;
        
        // Provide more helpful error messages
        switch (event.error) {
            case 'no-speech':
                errorMessage = 'No speech detected. Please speak louder or check your microphone.';
                break;
            case 'audio-capture':
                errorMessage = 'No microphone found. Please check your microphone connection.';
                break;
            case 'not-allowed':
                errorMessage = 'Microphone permission denied. Please allow microphone access in your browser settings.';
                break;
            case 'aborted':
                errorMessage = 'Recording was aborted.';
                break;
            case 'network':
                errorMessage = 'Network error. Please check your internet connection.';
                break;
            default:
                errorMessage = 'Recording error: ' + event.error;
        }
        
        voiceTextStatus.textContent = errorMessage;
        voiceTextStatus.classList.add('error');
        stopRecording();
    };
    recognition.onend = () => {
        stopRecording();
    };
}
// Event Listeners
speakBtn.addEventListener('click', handleSpeak);
stopBtn.addEventListener('click', handleStop);
recordBtn.addEventListener('click', handleRecord);
stopRecordBtn.addEventListener('click', handleStopRecording);
refreshHistoryBtn.addEventListener('click', loadHistory);
// Functions
function handleSpeak() {
    const text = textInput.value.trim();
    if (!text) {
        textVoiceStatus.textContent = 'Please enter some text';
        textVoiceStatus.classList.add('error');
        return;
    }
    // Stop any ongoing speech
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.onstart = () => {
        textVoiceStatus.textContent = 'Speaking...';
        textVoiceStatus.classList.remove('error');
        speakBtn.disabled = true;
        stopBtn.disabled = false;
    };
    utterance.onend = () => {
        textVoiceStatus.textContent = 'Finished speaking';
        textVoiceStatus.classList.remove('error');
        speakBtn.disabled = false;
        stopBtn.disabled = false;
        logAction('text-to-voice', text);
    };
    utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        textVoiceStatus.textContent = 'Error: Unable to speak';
        textVoiceStatus.classList.add('error');
        speakBtn.disabled = false;
        stopBtn.disabled = false;
    };
    synth.speak(utterance);
}
function handleStop() {
    synth.cancel();
    textVoiceStatus.textContent = 'Stopped';
    speakBtn.disabled = false;
    stopBtn.disabled = false;
}
async function handleRecord() {
    if (!recognition) {
        voiceTextStatus.textContent = 'Speech recognition not supported in this browser';
        voiceTextStatus.classList.add('error');
        return;
    }

    // Request microphone permission explicitly
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        // Stop the stream immediately as SpeechRecognition will handle it
        stream.getTracks().forEach(track => track.stop());
    } catch (error) {
        console.error('Microphone access denied:', error);
        voiceTextStatus.textContent = 'Microphone access denied. Please allow microphone access and try again.';
        voiceTextStatus.classList.add('error');
        return;
    }

    // Check if already recording
    if (isRecording) {
        voiceTextStatus.textContent = 'Recording is already in progress';
        return;
    }

    try {
        textOutput.value = '';
        voiceTextStatus.textContent = 'Starting recording...';
        voiceTextStatus.classList.remove('error');
        recognition.start();
    } catch (error) {
        console.error('Error starting recognition:', error);
        let errorMessage = 'Error starting recording';
        
        if (error.name === 'InvalidStateError') {
            errorMessage = 'Recognition is already running. Please stop it first.';
        } else if (error.message) {
            errorMessage = 'Error: ' + error.message;
        }
        
        voiceTextStatus.textContent = errorMessage;
        voiceTextStatus.classList.add('error');
        stopRecording();
    }
}
function handleStopRecording() {
    if (recognition && isRecording) {
        recognition.stop();
    }
}
function stopRecording() {
    isRecording = false;
    recordingStatus.classList.remove('active');
    recordingStatus.textContent = '';
    recordBtn.disabled = false;
    stopRecordBtn.disabled = true;
    if (!recognition) {
        voiceTextStatus.textContent = 'Recording stopped';
    }
}
async function logAction(actionType, details) {
    try {
        const response = await fetch(`${API_BASE_URL}/logs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                actionType: actionType,
                details: details
            })
        });
        if (response.ok) {
            console.log('Action logged successfully');
        }
    }
    catch (error) {
        console.error('Error logging action:', error);
    }
}
async function loadHistory() {
    try {
        const response = await fetch(`${API_BASE_URL}/logs`);
        if (!response.ok) {
            throw new Error('Failed to fetch logs');
        }
        const logs = await response.json();
        displayHistory(logs);
    }
    catch (error) {
        console.error('Error loading history:', error);
        historyContent.innerHTML = '<p class="error">Failed to load history. Make sure the backend is running.</p>';
    }
}
function displayHistory(logs) {
    if (logs.length === 0) {
        historyContent.innerHTML = '<p>No interactions yet</p>';
        return;
    }
    historyContent.innerHTML = logs.map(log => `
        <div class="history-item">
            <div class="history-item-header">
                <span>${log.actionType}</span>
                <span class="history-item-time">${formatTimestamp(log.timestamp)}</span>
            </div>
            <div class="history-item-details">${escapeHtml(log.details)}</div>
        </div>
    `).join('');
}
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
// Load history on page load
loadHistory();
