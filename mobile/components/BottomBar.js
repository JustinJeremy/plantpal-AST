import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';

const TABS = [
  { key: 'plants', label: 'My plants', icon: 'leaf-outline', activeIcon: 'leaf' },
  { key: 'add', label: 'Add plant', icon: 'add-circle-outline', activeIcon: 'add-circle' },
  { key: 'schedule', label: 'Schedule', icon: 'calendar-outline', activeIcon: 'calendar' },
];

// Matches the bottom navigation in the Figma design.
// Only "My plants" is built in this lab, so the other tabs show a friendly message.
export default function BottomBar({ active = 'plants' }) {
  const insets = useSafeAreaInsets();

  function openTab(tab) {
    if (tab.key !== active) {
      Alert.alert(tab.label, 'This screen is coming soon.');
    }
  }

  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {TABS.map((tab) => {
        const on = tab.key === active;
        return (
          <Pressable
            key={tab.key}
            onPress={() => openTab(tab)}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            style={({ pressed }) => [
              styles.tab,
              on && styles.tabOn,
              pressed && styles.tabPressed,
            ]}
          >
            <Ionicons
              name={on ? tab.activeIcon : tab.icon}
              size={22}
              color={on ? colors.primary : colors.text}
            />
            <Text style={[styles.label, on && styles.labelOn]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingTop: 8,
    paddingHorizontal: 12,
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#D8E2D6',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    gap: 2,
  },
  tabOn: { backgroundColor: colors.soft },
  tabPressed: { opacity: 0.7 },
  label: { fontFamily: fonts.medium, fontSize: 12, color: colors.text },
  labelOn: { fontFamily: fonts.bold, color: colors.primary },
});