import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { GlyphIcon, GlyphName } from './GlyphIcon';

export type FeedbackTone = 'info' | 'success' | 'warning' | 'danger';

interface ToastPayload {
  id: number;
  title: string;
  message: string;
  tone: FeedbackTone;
}

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
}

type FeedbackListener = {
  onNotify: (payload: ToastPayload) => void;
  onConfirm: (options: ConfirmOptions) => void;
};

let activeListener: FeedbackListener | null = null;
let toastSeq = 1;

/**
 * Cross-platform imperative notification and confirmation API.
 * Replaces native-only Alert.alert calls so feedback works reliably on Web, iOS, and Android.
 */
export const AppFeedback = {
  notify(title: string, message: string, tone: FeedbackTone = 'info'): void {
    activeListener?.onNotify({
      id: toastSeq++,
      title,
      message,
      tone,
    });
  },
  confirm(options: ConfirmOptions): void {
    if (activeListener) {
      activeListener.onConfirm(options);
    } else {
      options.onConfirm();
    }
  },
};

const TONE_META: Record<FeedbackTone, { accent: string; icon: GlyphName }> = {
  info: { accent: '#58A6FF', icon: 'info' },
  success: { accent: '#3FB950', icon: 'check' },
  warning: { accent: '#F0883E', icon: 'bolt' },
  danger: { accent: '#F85149', icon: 'shield' },
};

const USE_NATIVE_DRIVER = Platform.OS !== 'web';

export const AppFeedbackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const [confirmState, setConfirmState] = useState<ConfirmOptions | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const translateY = useRef(new Animated.Value(-24)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const dismissToast = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 150, useNativeDriver: USE_NATIVE_DRIVER }),
      Animated.timing(translateY, { toValue: -18, duration: 150, useNativeDriver: USE_NATIVE_DRIVER }),
    ]).start(() => setToast(null));
  };

  useEffect(() => {
    activeListener = {
      onNotify: (payload) => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
        setToast(payload);
        translateY.setValue(-18);
        opacity.setValue(0);
        Animated.parallel([
          Animated.spring(translateY, {
            toValue: 0,
            stiffness: 420,
            damping: 32,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 140,
            useNativeDriver: USE_NATIVE_DRIVER,
          }),
        ]).start();

        timerRef.current = setTimeout(() => {
          dismissToast();
        }, 2800);
      },
      onConfirm: (options) => {
        setConfirmState(options);
      },
    };

    return () => {
      activeListener = null;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [opacity, translateY]);

  const meta = toast ? TONE_META[toast.tone] : TONE_META.info;

  return (
    <View style={styles.root}>
      {children}

      {toast && (
        <Animated.View
          pointerEvents="box-none"
          style={[
            styles.toastWrap,
            {
              opacity,
              transform: [{ translateY }],
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={dismissToast}
            style={[styles.toastCard, { borderLeftColor: meta.accent }]}
          >
            <View style={[styles.toastIconBox, { borderColor: `${meta.accent}66` }]}>
              <GlyphIcon name={meta.icon} size={18} color={meta.accent} />
            </View>
            <View style={styles.toastBody}>
              <Text style={styles.toastTitle} numberOfLines={1}>
                {toast.title}
              </Text>
              <Text style={styles.toastMessage} numberOfLines={2}>
                {toast.message}
              </Text>
            </View>
            <GlyphIcon name="close" size={14} color="#8B949E" />
          </TouchableOpacity>
        </Animated.View>
      )}

      <Modal
        visible={confirmState !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmState(null)}
      >
        <View style={styles.modalScrim}>
          <View style={styles.confirmCard}>
            <View style={styles.confirmHeader}>
              <View
                style={[
                  styles.confirmIconBox,
                  {
                    borderColor: confirmState?.destructive ? '#F85149' : '#58A6FF',
                  },
                ]}
              >
                <GlyphIcon
                  name={confirmState?.destructive ? 'flag' : 'info'}
                  size={18}
                  color={confirmState?.destructive ? '#F85149' : '#58A6FF'}
                />
              </View>
              <Text style={styles.confirmTitle}>{confirmState?.title}</Text>
            </View>

            <Text style={styles.confirmMessage}>{confirmState?.message}</Text>

            <View style={styles.confirmActions}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setConfirmState(null)}
              >
                <Text style={styles.cancelBtnText}>
                  {confirmState?.cancelLabel || 'Cancel'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.confirmBtn,
                  confirmState?.destructive && styles.confirmBtnDestructive,
                ]}
                onPress={async () => {
                  const action = confirmState?.onConfirm;
                  setConfirmState(null);
                  if (action) {
                    await action();
                  }
                }}
              >
                <Text style={styles.confirmBtnText}>
                  {confirmState?.confirmLabel || 'Confirm'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  toastWrap: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    alignItems: 'center',
    zIndex: 9999,
  },
  toastCard: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#0D1117',
    borderWidth: 1,
    borderColor: '#30363D',
    borderLeftWidth: 4,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 10,
  },
  toastIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastBody: {
    flex: 1,
  },
  toastTitle: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '800',
  },
  toastMessage: {
    color: '#8B949E',
    fontSize: 11.5,
    marginTop: 2,
    lineHeight: 15,
  },
  modalScrim: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  confirmCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#0D1117',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#30363D',
    padding: 18,
  },
  confirmHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  confirmIconBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmTitle: {
    flex: 1,
    color: '#F0F6FC',
    fontSize: 16,
    fontWeight: '800',
  },
  confirmMessage: {
    color: '#8B949E',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 18,
  },
  confirmActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  cancelBtn: {
    minHeight: 48,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#30363D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#F0F6FC',
    fontSize: 13,
    fontWeight: '700',
  },
  confirmBtn: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 8,
    backgroundColor: '#1F6FEB',
    borderWidth: 1,
    borderColor: '#58A6FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmBtnDestructive: {
    backgroundColor: '#B62324',
    borderColor: '#F85149',
  },
  confirmBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
});
