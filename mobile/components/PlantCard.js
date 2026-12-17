import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, shadow } from '../theme';

// Reusable card. It only knows what its props tell it.
// Props: name, schedule (string), status ('due' | 'watered'), image, onPress, onWater
export default function PlantCard({ name, schedule, status, image, onPress, onWater }) {
  const due = status === 'due';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image source={image} style={styles.photo} resizeMode="cover" />

      {/* Header row with Flexbox: name on the left, status badge on the right */}
      <View style={styles.headerRow}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <View style={[styles.badge, !due && styles.badgeDone]}>
          <Text style={[styles.status, !due && styles.statusDone]}>
            {due ? 'Due today' : 'Watered'}
          </Text>
        </View>
      </View>

      <Text style={styles.schedule} numberOfLines={1}>{schedule}</Text>

      {due && (
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onWater?.();
          }}
          style={({ pressed }) => [styles.waterButton, pressed && styles.waterPressed]}
        >
          <Ionicons name="water-outline" size={18} color="#fff" />
          <Text style={styles.waterText}>Water</Text>
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 12,
    ...shadow,
  },
  pressed: { opacity: 0.88, transform: [{ scale: 0.98 }] },
  photo: { width: '100%', height: 90, borderRadius: 12, backgroundColor: colors.soft },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  name: {
    flex: 1,
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
  },
  badge: {
    backgroundColor: colors.soft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeDone: {
    backgroundColor: '#e6f4ea',
  },
  status: { fontFamily: fonts.medium, fontSize: 12, color: colors.dueText },
  statusDone: { color: colors.primary },
  schedule: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 4 },
  waterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 12,
  },
  waterPressed: { opacity: 0.85 },
  waterText: { fontFamily: fonts.bold, color: '#fff', fontSize: 16 },
});