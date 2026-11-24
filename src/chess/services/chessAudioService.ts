import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

/**
 * Chess Tactile Haptics & Studio Audio Service.
 * Strictly adheres to the Audio Anti-Slop Baseline: zero procedural oscillator or noise synthesis.
 * Remains audio-silent until verified studio foley assets are bundled, while firing tactile
 * native haptics for moves, captures, checks, rewinds, and match conclusions.
 */
class ChessHapticsAudioService {
  private isMuted: boolean = false;

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
  }

  public isSoundMuted(): boolean {
    return this.isMuted;
  }

  public playMove(): void {
    if (this.isMuted) return;
    this.triggerHaptic('light');
  }

  public playCapture(): void {
    if (this.isMuted) return;
    this.triggerHaptic('heavy');
  }

  public playCheck(): void {
    if (this.isMuted) return;
    this.triggerHaptic('medium');
  }

  public playRewind(): void {
    if (this.isMuted) return;
    this.triggerHaptic('heavy');
  }

  public playVictory(): void {
    if (this.isMuted) return;
    if (Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      } catch {
        // Safe fallback
      }
    }
  }

  public playDefeat(): void {
    if (this.isMuted) return;
    if (Platform.OS !== 'web') {
      try {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
      } catch {
        // Safe fallback
      }
    }
  }

  public playCoin(): void {
    if (this.isMuted) return;
    this.triggerHaptic('light');
  }

  private triggerHaptic(style: 'light' | 'medium' | 'heavy'): void {
    if (Platform.OS === 'web') return;
    try {
      if (style === 'light') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      } else if (style === 'medium') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      } else {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
      }
    } catch {
      // Safe fallback
    }
  }
}

export const ChessAudio = new ChessHapticsAudioService();
