import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, shadow } from '../theme';

export default function DetailScreen({ route }) {
  // Read the data sent by navigation.navigate("Detail", { plant })
  const { plant } = route.params;

  const [history, setHistory] = useState(plant.history);
  const [status, setStatus] = useState(plant.status);
  const [lastWatered, setLastWatered] = useState(plant.lastWatered);
  const [nextDue, setNextDue] = useState(plant.status === 'due' ? 'Today' : plant.nextWatering);

  function logWatering() {
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setHistory((prev) => [{ id: String(Date.now()), date: 'Today', time }, ...prev]);
    setStatus('watered');
    setLastWatered('Today');
    setNextDue(`In ${plant.everyDays} days`);
  }

  const due = status === 'due';

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image source={plant.image} style={styles.hero} resizeMode="cover" />

      <View style={styles.titleRow}>
        <Text style={styles.name}>{plant.name}</Text>
        <View style={[styles.badge, !due && styles.badgeDone]}>
          <Text style={[styles.badgeText, !due && styles.badgeTextDone]}>
            {due ? 'Due today' : 'Watered'}
          </Text>
        </View>
      </View>
      <Text style={styles.sub}>{plant.species} · {plant.location}</Text>

      <View style={styles.statsRow}>
        <Stat big={`${plant.everyDays} days`} small="Water every" />
        <Stat big={lastWatered} small="Last watered" />
        <Stat big={nextDue} small="Next due" />
      </View>

      <View style={styles.historyCard}>
        <Text style={styles.historyTitle}>Watering history</Text>
        {history.map((h) => (
          <View key={h.id} style={styles.historyRow}>
            <Ionicons name="checkmark" size={18} color={colors.primary} />
            <Text style={styles.historyDate}>{h.date}</Text>
            <Text style={styles.historyTime}>{h.time}</Text>
          </View>
        ))}
      </View>

      <View style={styles.reminder}>
        <Ionicons name="notifications-outline" size={18} color={colors.primary} />
        <Text style={styles.reminderText}>Reminder at 9:00 AM on watering days.</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.85 }]}
        onPress={logWatering}
      >
        <Ionicons name="water-outline" size={20} color="#fff" />
        <Text style={styles.primaryText}>Log watering now</Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [styles.secondaryBtn, pressed && { opacity: 0.85 }]}
        onPress={() => Alert.alert('Edit schedule', 'Schedule editing is coming soon.')}
      >
        <Text style={styles.secondaryText}>Edit schedule</Text>
      </Pressable>
    </ScrollView>
  );
}

function Stat({ big, small }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statBig} numberOfLines={1} adjustsFontSizeToFit>{big}</Text>
      <Text style={styles.statSmall}>{small}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 48 },
  hero: { width: '100%', height: 154, borderRadius: 16, backgroundColor: colors.soft },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  name: { fontFamily: fonts.extrabold, fontSize: 26, color: colors.text },
  badge: { backgroundColor: colors.dueBg, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  badgeDone: { backgroundColor: colors.soft },
  badgeText: { fontFamily: fonts.medium, color: colors.dueText, fontSize: 13 },
  badgeTextDone: { color: colors.primary },
  sub: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 2 },
  statsRow: { flexDirection: 'row', gap: 10, marginTop: 16 },
  stat: { flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 14, ...shadow },
  statBig: { fontFamily: fonts.bold, fontSize: 17, color: colors.text },
  statSmall: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 2 },
  historyCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginTop: 14, ...shadow },
  historyTitle: { fontFamily: fonts.bold, fontSize: 18, color: colors.text, marginBottom: 6 },
  historyRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  historyDate: { flex: 1, fontFamily: fonts.medium, fontSize: 15, color: colors.text },
  historyTime: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted },
  reminder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.soft,
    borderRadius: 14,
    padding: 14,
    marginTop: 14,
  },
  reminderText: { flex: 1, fontFamily: fonts.regular, fontSize: 13, color: colors.primary },
  primaryBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 14,
  },
  primaryText: { fontFamily: fonts.bold, color: '#fff', fontSize: 16 },
  secondaryBtn: {
    backgroundColor: colors.soft,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 10,
    alignItems: 'center',
  },
  secondaryText: { fontFamily: fonts.bold, color: colors.primary, fontSize: 16 },
});
