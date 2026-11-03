// Web Speech API utilities for French TTS (Text-to-Speech) and STT (Speech-to-Text)

type SpeakingListener = (isSpeaking: boolean, currentText: string) => void;

class FrenchSpeechService {
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private preferredRate: number = 0.92;
  private listeners: Set<SpeakingListener> = new Set();
  private currentlySpeaking: boolean = false;
  private currentText: string = '';

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  public subscribe(listener: SpeakingListener): () => void {
    this.listeners.add(listener);
    listener(this.currentlySpeaking, this.currentText);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(speaking: boolean, text: string = '') {
    this.currentlySpeaking = speaking;
    this.currentText = text;
    this.listeners.forEach((fn) => fn(speaking, text));
  }

  public getFrenchVoices(): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    if (this.voices.length === 0) {
      this.voices = this.synth.getVoices();
    }
    return this.voices.filter((v) => v.lang.toLowerCase().startsWith('fr'));
  }

  public setRate(rate: number) {
    this.preferredRate = Math.max(0.6, Math.min(1.3, rate));
  }

  public getRate(): number {
    return this.preferredRate;
  }

  public speak(text: string, customRate?: number, onEnd?: () => void) {
    if (!this.synth) {
      if (onEnd) onEnd();
      return;
    }

    this.synth.cancel();

    const cleanText = text
      .replace(/[*_#`~]/g, '')
      .replace(/\[(.*?)\]/g, '$1')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'fr-FR';
    utterance.rate = customRate ?? this.preferredRate;
    utterance.pitch = 1.0;

    const frVoices = this.getFrenchVoices();
    if (frVoices.length > 0) {
      const naturalVoice =
        frVoices.find(
          (v) =>
            v.name.includes('Natural') ||
            v.name.includes('Google') ||
            v.name.includes('Denise') ||
            v.name.includes('Henri')
        ) ||
        frVoices.find((v) => v.lang === 'fr-FR') ||
        frVoices[0];
      if (naturalVoice) {
        utterance.voice = naturalVoice;
      }
    }

    utterance.onstart = () => {
      this.notify(true, cleanText);
    };

    utterance.onend = () => {
      this.notify(false, '');
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.notify(false, '');
      if (onEnd) onEnd();
    };

    this.notify(true, cleanText);
    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.notify(false, '');
  }
}

export const speechService = new FrenchSpeechService();

export interface SpeechRecognitionResultCallback {
  onResult: (transcript: string, isFinal: boolean) => void;
  onError?: (error: string) => void;
  onEnd?: () => void;
}

export function createFrenchRecognizer(
  callbacks: SpeechRecognitionResultCallback
) {
  if (typeof window === 'undefined') return null;

  const SpeechRecognitionAPI =
    (window as unknown as Record<string, unknown>).SpeechRecognition ||
    (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

  if (!SpeechRecognitionAPI) {
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognition: any = new (SpeechRecognitionAPI as any)();
  recognition.lang = 'fr-FR';
  recognition.continuous = true;
  recognition.interimResults = true;

  let accumulatedFinal = '';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onresult = (event: any) => {
    let interimTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        accumulatedFinal += event.results[i][0].transcript + ' ';
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }
    callbacks.onResult(
      (accumulatedFinal + interimTranscript).trim(),
      interimTranscript === ''
    );
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onerror = (event: any) => {
    if (callbacks.onError) {
      callbacks.onError(event.error || 'Erreur de reconnaissance vocale');
    }
  };

  recognition.onend = () => {
    if (callbacks.onEnd) {
      callbacks.onEnd();
    }
  };

  return {
    start: () => {
      accumulatedFinal = '';
      try {
        recognition.start();
      } catch {
        // Already started
      }
    },
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // Ignore stop errors
      }
    },
  };
}
