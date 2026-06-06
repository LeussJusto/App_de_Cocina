// src/services/VoiceService.js
class VoiceService {
  constructor() {
    this.recognition = null;
    this.synthesis = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this._isSupported = typeof window !== 'undefined' && 
                        ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
    this._shouldRestart = false;
    this.onResultCallback = null;
  }

  isSupported() {
    return this._isSupported;
  }

  init() {
    if (!this._isSupported) return false;
    if (this.recognition) return true;

    try {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = false;
      this.recognition.lang = 'es-PE';
      this.recognition.maxAlternatives = 1;

      this.recognition.onresult = (event) => {
        if (!this.onResultCallback) return;
        const resultIndex = event.resultIndex;
        const transcript = event.results[resultIndex][0].transcript;
        console.log('Voice recognized transcript:', transcript);
        this.onResultCallback(transcript);
      };

      this.recognition.onerror = (event) => {
        console.warn('SpeechRecognition error occurred:', event.error);
        if (event.error === 'no-speech') {
          // Keep listening or ignore
          return;
        }
      };

      this.recognition.onend = () => {
        console.log('SpeechRecognition ended. shouldRestart:', this._shouldRestart);
        if (this._shouldRestart && this.recognition) {
          try {
            this.recognition.start();
          } catch (e) {
            console.error('Error restarting speech recognition:', e);
          }
        }
      };

      return true;
    } catch (error) {
      console.error('Failed to initialize SpeechRecognition:', error);
      return false;
    }
  }

  startListening(onResult) {
    this.init();
    if (!this.recognition) return;
    
    this.onResultCallback = onResult;
    this._shouldRestart = true;
    
    try {
      this.recognition.start();
      console.log('Voice listening started');
    } catch (e) {
      // recognition might already be started, ignore
      console.log('SpeechRecognition start attempt details:', e.message);
    }
  }

  stopListening() {
    this._shouldRestart = false;
    if (this.recognition) {
      try {
        this.recognition.stop();
        console.log('Voice listening stopped');
      } catch (e) {
        console.error('Error stopping speech recognition:', e);
      }
    }
  }

  speak(text, onEnd = null) {
    if (!this.synthesis) return;
    try {
      this.synthesis.cancel(); // Cancel any speech currently playing

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-PE';
      utterance.rate = 0.9; // Slightly reduced speed for clarity and senior accessibility
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      if (onEnd) {
        utterance.onend = onEnd;
      }

      this.synthesis.speak(utterance);
    } catch (error) {
      console.error('Error in Text-to-Speech (speak):', error);
    }
  }

  cancelSpeaking() {
    if (this.synthesis) {
      try {
        this.synthesis.cancel();
      } catch (e) {
        console.error('Error cancelling speaking:', e);
      }
    }
  }
}

export default new VoiceService();
