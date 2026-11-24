import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export type StudioSfxType =
  | 'card_lift'
  | 'card_strike'
  | 'heavy_strike'
  | 'shield_up'
  | 'power_surge'
  | 'status_inflict'
  | 'enemy_attack'
  | 'relic_trigger'
  | 'gold_gain'
  | 'button_click'
  | 'victory'
  | 'defeat';

/**
 * Antigravity Game Studio — Tactile Haptics & Studio Audio Hook Engine.
 * Complies with the Audio Anti-Slop Baseline: zero procedural sine/oscillator synthesis.
 * Remains silent on audio until verified studio assets (.wav/.ogg/.mp3) are bundled,
 * while delivering calibrated native haptic impulses on iOS and Android.
 */
class GameStudioEngineImpl {
  private sfxEnabled: boolean = false;
  private hapticsEnabled: boolean = true;
  private jukeboxPlaying: boolean = false;

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public toggleSfx(): boolean {
    this.sfxEnabled = !this.sfxEnabled;
    if (this.hapticsEnabled) {
      this.triggerHaptic('button_click');
    }
    return this.sfxEnabled;
  }

  public isHapticsEnabled(): boolean {
    return this.hapticsEnabled;
  }

  public toggleHaptics(): boolean {
    this.hapticsEnabled = !this.hapticsEnabled;
    if (this.hapticsEnabled) {
      this.triggerHaptic('button_click');
    }
    return this.hapticsEnabled;
  }

  public isJukeboxPlaying(): boolean {
    return this.jukeboxPlaying;
  }

  public toggleJukebox(): boolean {
    if (this.jukeboxPlaying) {
      this.stopJukebox();
    } else {
      this.startJukebox();
    }
    return this.jukeboxPlaying;
  }

  public startJukebox(): void {
    // Silent until verified studio orchestral/foley tracks are supplied.
    this.jukeboxPlaying = false;
  }

  public stopJukebox(): void {
    this.jukeboxPlaying = false;
  }

  /**
   * Trigger calibrated tactile haptic feedback on supported native devices.
   */
  public playSfx(type: StudioSfxType): void {
    if (this.hapticsEnabled) {
      this.triggerHaptic(type);
    }
  }

  private triggerHaptic(type: StudioSfxType): void {
    if (Platform.OS === 'web') return;
    try {
      switch (type) {
        case 'card_lift':
        case 'button_click':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          break;
        case 'card_strike':
        case 'shield_up':
        case 'status_inflict':
        case 'gold_gain':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
          break;
        case 'heavy_strike':
        case 'enemy_attack':
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
          break;
        case 'power_surge':
        case 'relic_trigger':
        case 'victory':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
          break;
        case 'defeat':
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
          break;
      }
    } catch {
      // Safe fallback on unsupported devices
    }
  }
}

export const GameStudioEngine = new GameStudioEngineImpl();
