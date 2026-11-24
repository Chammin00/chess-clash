import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import Svg, { Path, Circle, Rect, Polygon, Polyline, Line } from 'react-native-svg';

export type GlyphName =
  | 'spire'
  | 'chess'
  | 'gwent'
  | 'duel'
  | 'turbo'
  | 'deck'
  | 'leaderboard'
  | 'shop'
  | 'pass'
  | 'gold'
  | 'gem'
  | 'heart'
  | 'shield'
  | 'sword'
  | 'bolt'
  | 'crown'
  | 'skull'
  | 'trophy'
  | 'star'
  | 'flame'
  | 'snowflake'
  | 'cloud'
  | 'rain'
  | 'sun'
  | 'map'
  | 'dice'
  | 'flag'
  | 'back'
  | 'close'
  | 'refresh'
  | 'check'
  | 'arrow'
  | 'haptics'
  | 'scroll'
  | 'info'
  | 'users'
  | 'cpu'
  | 'crypt'
  | 'chevronUp'
  | 'chevronDown'
  | 'play'
  | 'lock'
  | 'user';

interface Props {
  name: GlyphName;
  size?: number;
  color?: string;
  secondaryColor?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Dual-tone inline SVG vector icon component.
 * Enforces crisp 2px stroke geometry with zero OS emoji asset flips.
 */
export const GlyphIcon: React.FC<Props> = ({
  name,
  size = 18,
  color = '#F0F6FC',
  secondaryColor,
  style,
}) => {
  const accentFill = secondaryColor || `${color}2E`;

  const renderPaths = () => {
    switch (name) {
      case 'spire':
        return (
          <>
            <Polygon
              points="12 2 18 9 15 9 19 15 16 15 20 21 4 21 8 15 5 15 9 9 6 9"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Line x1="12" y1="2" x2="12" y2="21" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
          </>
        );
      case 'chess':
        return (
          <>
            <Path
              d="M7 20h10M8 17h8l-1-5 2-4-3-3h-4l-1 3-2 1 1 3 1 1-1 4z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Circle cx="11.5" cy="7.5" r="0.8" fill={color} />
          </>
        );
      case 'gwent':
        return (
          <>
            <Rect
              x="5"
              y="3"
              width="12"
              height="16"
              rx="2"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
            />
            <Path
              d="M9 7h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <Polygon points="11 9 13.5 11.5 11 14 8.5 11.5" fill={color} />
          </>
        );
      case 'duel':
      case 'sword':
        return (
          <>
            <Path
              d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Path
              d="M14.5 6.5L18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );
      case 'turbo':
        return (
          <>
            <Path
              d="M3 13l2-5a2 2 0 0 1 1.9-1.3h8.2a2 2 0 0 1 1.8 1.2L19 11h1.5a1.5 1.5 0 0 1 1.5 1.5V16h-2"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Line x1="8" y1="16" x2="15" y2="16" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Circle cx="6.5" cy="16.5" r="2.2" fill={accentFill} stroke={color} strokeWidth={2} />
            <Circle cx="17.5" cy="16.5" r="2.2" fill={accentFill} stroke={color} strokeWidth={2} />
          </>
        );
      case 'deck':
        return (
          <>
            <Rect x="4" y="5" width="12" height="16" rx="2" fill={accentFill} stroke={color} strokeWidth={2} />
            <Path d="M8 3h10a2 2 0 0 1 2 2v14" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'leaderboard':
      case 'trophy':
        return (
          <>
            <Path
              d="M6 4h12v5a6 6 0 0 1-12 0V4z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Path
              d="M6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3M12 15v5M8 20h8"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );
      case 'shop':
        return (
          <>
            <Path
              d="M6 7h12l1 13H5L6 7z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Path d="M9 7V6a3 3 0 0 1 6 0v1" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'pass':
      case 'scroll':
        return (
          <>
            <Path
              d="M7 4h11a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
            />
            <Line x1="9" y1="9" x2="16" y2="9" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="9" y1="13" x2="15" y2="13" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'gold':
        return (
          <>
            <Circle cx="12" cy="12" r="8.5" fill={accentFill} stroke={color} strokeWidth={2} />
            <Circle cx="12" cy="12" r="4.5" stroke={color} strokeWidth={1.6} />
          </>
        );
      case 'gem':
        return (
          <Polygon
            points="6 4 18 4 21 9 12 20 3 9"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'heart':
        return (
          <Path
            d="M12 20.5s-7.5-4.7-9-9.4A5.1 5.1 0 0 1 12 6.8a5.1 5.1 0 0 1 9 4.3c-1.5 4.7-9 9.4-9 9.4z"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'shield':
        return (
          <Path
            d="M12 3l7 3v5.5c0 4.6-3 8.5-7 9.5-4-1-7-4.9-7-9.5V6l7-3z"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'bolt':
        return (
          <Polygon
            points="13 2 4 14 11 14 10 22 20 10 13 10"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'crown':
        return (
          <Polygon
            points="3 18 5 7 9.5 12 12 5 14.5 12 19 7 21 18"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'skull':
        return (
          <>
            <Path
              d="M12 3a7 7 0 0 0-7 7c0 2.6 1.4 4.8 3.5 6v3h7v-3c2.1-1.2 3.5-3.4 3.5-6a7 7 0 0 0-7-7z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Circle cx="9.5" cy="11" r="1.3" fill={color} />
            <Circle cx="14.5" cy="11" r="1.3" fill={color} />
          </>
        );
      case 'star':
        return (
          <Polygon
            points="12 2.5 14.9 8.6 21.5 9.5 16.7 14.2 17.9 20.8 12 17.6 6.1 20.8 7.3 14.2 2.5 9.5 9.1 8.6"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'flame':
        return (
          <Path
            d="M12 2.5c2 3.5 6 6.2 6 10.5a6 6 0 1 1-12 0c0-2.8 1.5-5.3 3.5-7 0 2 1.2 3.2 2.5 3.5 0-2.5 0-4.8 0-7z"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'snowflake':
        return (
          <>
            <Line x1="12" y1="2" x2="12" y2="22" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="3.3" y1="7" x2="20.7" y2="17" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="20.7" y1="7" x2="3.3" y2="17" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'cloud':
        return (
          <Path
            d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.7 8.4 4.2 4.2 0 0 0 6.5 18z"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'rain':
        return (
          <>
            <Path
              d="M6.5 15h11a3.8 3.8 0 0 0 .7-7.5A5.2 5.2 0 0 0 8 6 4 4 0 0 0 6.5 15z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Line x1="8" y1="18" x2="7" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="12.5" y1="18" x2="11.5" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="17" y1="18" x2="16" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'sun':
        return (
          <>
            <Circle cx="12" cy="12" r="4.5" fill={accentFill} stroke={color} strokeWidth={2} />
            <Line x1="12" y1="2" x2="12" y2="4.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="12" y1="19.5" x2="12" y2="22" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="2" y1="12" x2="4.5" y2="12" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="19.5" y1="12" x2="22" y2="12" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="4.9" y1="4.9" x2="6.7" y2="6.7" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="17.3" y1="17.3" x2="19.1" y2="19.1" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="19.1" y1="4.9" x2="17.3" y2="6.7" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="6.7" y1="17.3" x2="4.9" y2="19.1" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'map':
        return (
          <Polygon
            points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'dice':
        return (
          <>
            <Rect x="4" y="4" width="16" height="16" rx="3" fill={accentFill} stroke={color} strokeWidth={2} />
            <Circle cx="9" cy="9" r="1.2" fill={color} />
            <Circle cx="15" cy="9" r="1.2" fill={color} />
            <Circle cx="12" cy="12" r="1.2" fill={color} />
            <Circle cx="9" cy="15" r="1.2" fill={color} />
            <Circle cx="15" cy="15" r="1.2" fill={color} />
          </>
        );
      case 'flag':
        return (
          <>
            <Path
              d="M5 21V4h11l-2 4 2 4H5"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );
      case 'back':
        return (
          <Polyline
            points="15 18 9 12 15 6"
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'close':
        return (
          <>
            <Line x1="6" y1="6" x2="18" y2="18" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
            <Line x1="18" y1="6" x2="6" y2="18" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
          </>
        );
      case 'refresh':
        return (
          <>
            <Path
              d="M20 11a8 8 0 1 0 2 5.3M20 4v7h-7"
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );
      case 'check':
        return (
          <Polyline
            points="5 12.5 10 17.5 19.5 6.5"
            fill="none"
            stroke={color}
            strokeWidth={2.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'arrow':
        return (
          <>
            <Line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Polyline
              points="13 6 19 12 13 18"
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );
      case 'haptics':
        return (
          <>
            <Rect x="8" y="4" width="8" height="16" rx="2" fill={accentFill} stroke={color} strokeWidth={2} />
            <Path d="M4 9l-1.5 3L4 15M20 9l1.5 3L20 15" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'info':
        return (
          <>
            <Circle cx="12" cy="12" r="9" fill={accentFill} stroke={color} strokeWidth={2} />
            <Line x1="12" y1="11" x2="12" y2="16" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Circle cx="12" cy="8" r="1" fill={color} />
          </>
        );
      case 'users':
        return (
          <>
            <Circle cx="9" cy="8.5" r="3" fill={accentFill} stroke={color} strokeWidth={2} />
            <Path d="M3.5 19a5.5 5.5 0 0 1 11 0" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Circle cx="16.5" cy="9.5" r="2.2" stroke={color} strokeWidth={1.8} />
            <Path d="M16 14.5a4.2 4.2 0 0 1 4.5 4.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          </>
        );
      case 'cpu':
        return (
          <>
            <Rect x="6" y="6" width="12" height="12" rx="2" fill={accentFill} stroke={color} strokeWidth={2} />
            <Rect x="9.5" y="9.5" width="5" height="5" fill={color} />
            <Line x1="9" y1="3" x2="9" y2="6" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="15" y1="3" x2="15" y2="6" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="9" y1="18" x2="9" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="15" y1="18" x2="15" y2="21" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="3" y1="9" x2="6" y2="9" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="3" y1="15" x2="6" y2="15" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="18" y1="9" x2="21" y2="9" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="18" y1="15" x2="21" y2="15" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'crypt':
        return (
          <>
            <Path
              d="M6 20V10a6 6 0 0 1 12 0v10H6z"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Line x1="4" y1="20" x2="20" y2="20" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="12" y1="9" x2="12" y2="15" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="9.5" y1="11.5" x2="14.5" y2="11.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </>
        );
      case 'chevronUp':
        return (
          <Polyline
            points="6 15 12 9 18 15"
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'chevronDown':
        return (
          <Polyline
            points="6 9 12 15 18 9"
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case 'play':
        return (
          <Polygon
            points="6 4 20 12 6 20"
            fill={accentFill}
            stroke={color}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        );
      case 'lock':
        return (
          <>
            <Rect
              x="5"
              y="11"
              width="14"
              height="10"
              rx="2"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
            />
            <Path
              d="M8 11V7a4 4 0 0 1 8 0v4"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
      case 'user':
        return (
          <>
            <Circle
              cx="12"
              cy="8"
              r="4"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
            />
            <Path
              d="M4 20a8 8 0 0 1 16 0"
              fill={accentFill}
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
          </>
        );
    }
  };

  return (
    <View
      style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}
      accessibilityRole="image"
    >
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        {renderPaths()}
      </Svg>
    </View>
  );
};
