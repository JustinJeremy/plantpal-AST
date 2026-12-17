import { Image, Pressable, StyleSheet, Text } from 'react-native';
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
      <Text style={styles.name} numberOfLines={1}>{name}</Text>
      <Text style={styles.schedule} numberOfLines={1}>{schedule}</Text>
      <Text style={[styles.status, !due && styles.statusDone]}>
        {due ? 'Due today' : 'Watered'}
      </Text>

      {due && (
        <Pressable
          onPress={onWater}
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
  name: { fontFamily: fonts.bold, fontSize: 19, color: colors.text, marginTop: 12 },
  schedule: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 4 },
  status: { fontFamily: fonts.medium, fontSize: 13, color: colors.dueText, marginTop: 8 },
  statusDone: { color: colors.primary },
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
