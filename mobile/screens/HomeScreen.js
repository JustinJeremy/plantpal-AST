import { useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import PlantCard from '../components/PlantCard';
import BottomBar from '../components/BottomBar';
import { PLANTS } from '../data/plants';
import { colors, fonts, shadow } from '../theme';

const today = new Date()
  .toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  .toUpperCase()
  .replace(',', ' ·'); // THURSDAY · DECEMBER 17

const plural = (n) => (n === 1 ? 'plant' : 'plants');

export default function HomeScreen({ navigation }) {
  const [plants, setPlants] = useState(PLANTS);

  const due = plants.filter((p) => p.status === 'due');
  const watered = plants.filter((p) => p.status === 'watered');

  function waterPlant(id) {
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setPlants((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: 'watered', wateredAt: time, nextWatering: `in ${p.everyDays} days` }
          : p
      )
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header row: flexDirection row + space-between */}
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>HI ANA · {today}</Text>
            <Text style={styles.title}>My plants</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="About PlantPal"
              style={({ pressed }) => [styles.headerButton, pressed && { opacity: 0.8 }]}
              onPress={() => navigation.navigate('About')}
            >
              <Ionicons name="information-circle-outline" size={22} color={colors.text} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Watering reminders"
              style={({ pressed }) => [styles.headerButton, pressed && { opacity: 0.8 }]}
              onPress={() => Alert.alert('Reminders', 'Watering reminders are on for 9:00 AM.')}
            >
              <Ionicons name="notifications-outline" size={22} color={colors.text} />
            </Pressable>
          </View>
        </View>

        {/* Summary banner */}
        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerSmall}>A little care, a lot of growth.</Text>
            <Text style={styles.bannerBig}>
              {due.length === 0
                ? 'All plants are happy'
                : `${due.length} ${due.length === 1 ? 'plant needs' : 'plants need'} water`}
            </Text>
            <Text style={styles.bannerSmall}>You've already watered {watered.length} today.</Text>
          </View>
          <Ionicons name="water-outline" size={36} color="#fff" />
        </View>

        {/* Due today */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Due today</Text>
          <Text style={styles.count}>{due.length} {plural(due.length)}</Text>
        </View>
        {due.length === 0 ? (
          <View style={styles.emptyCard}>
            <Ionicons name="checkmark-circle-outline" size={28} color={colors.primary} />
            <Text style={styles.emptyText}>All caught up. Nothing needs water right now.</Text>
          </View>
        ) : (
          <View style={styles.dueRow}>
            {due.map((p) => (
              <PlantCard
                key={p.id}
                name={p.name}
                schedule={`Every ${p.everyDays} days · ${p.place}`}
                status={p.status}
                image={p.image}
                onPress={() => navigation.navigate('Detail', { plant: p })}
                onWater={() => waterPlant(p.id)}
              />
            ))}
            {/* keeps a lone card at half width instead of stretching */}
            {due.length === 1 && <View style={{ flex: 1 }} />}
          </View>
        )}

        {/* Watered today */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Watered today</Text>
          <Text style={styles.count}>{watered.length} {plural(watered.length)}</Text>
        </View>
        {watered.map((p) => (
          <Pressable
            key={p.id}
            style={({ pressed }) => [styles.wateredRow, pressed && { opacity: 0.88 }]}
            onPress={() => navigation.navigate('Detail', { plant: p })}
          >
            <Image source={p.image} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.wateredName}>{p.name}</Text>
              <Text style={styles.wateredInfo}>Watered today, {p.wateredAt}</Text>
              <Text style={styles.wateredNext}>Next watering · {p.nextWatering}</Text>
            </View>
            <Ionicons name="checkmark" size={22} color={colors.primary} />
          </Pressable>
        ))}
      </ScrollView>

      <BottomBar active="plants" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 28 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { fontFamily: fonts.medium, fontSize: 12, letterSpacing: 0.6, color: colors.muted },
  title: { fontFamily: fonts.extrabold, fontSize: 34, color: colors.text, marginTop: 2 },
  headerActions: { flexDirection: 'row', gap: 10 },
  headerButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 16,
    marginTop: 16,
  },
  bannerSmall: { fontFamily: fonts.regular, color: '#E5EEE3', fontSize: 13 },
  bannerBig: { fontFamily: fonts.bold, color: '#fff', fontSize: 20, marginVertical: 4 },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: { fontFamily: fonts.bold, fontSize: 22, color: colors.text },
  count: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted },
  dueRow: { flexDirection: 'row', gap: 12 },
  emptyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.soft,
    borderRadius: 20,
    padding: 16,
  },
  emptyText: { flex: 1, fontFamily: fonts.medium, fontSize: 14, color: colors.primary },
  wateredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
    ...shadow,
  },
  thumb: { width: 62, height: 62, borderRadius: 12, backgroundColor: colors.soft },
  wateredName: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  wateredInfo: { fontFamily: fonts.medium, fontSize: 13, color: colors.primary, marginTop: 2 },
  wateredNext: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 2 },
});
