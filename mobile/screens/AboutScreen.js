import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, shadow } from '../theme';

const DEVELOPERS = ['Asilo, Mark Daniel', 'Siochi, One Khyle', 'Tania, Justin Jeremy'];

export default function AboutScreen() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.intro}>
        <View style={styles.logo}>
          <Ionicons name="leaf" size={34} color="#fff" />
        </View>
        <Text style={styles.title}>A little care, a lot of growth.</Text>
        <Text style={styles.description}>
          PlantPal helps you keep track of watering and care for your plants.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Meet the developers</Text>
      <View style={styles.developerList}>
        {DEVELOPERS.map((developer, index) => (
          <View key={developer} style={styles.developerCard}>
            <View style={styles.avatar}>
              <Ionicons name="person-outline" size={22} color={colors.primary} />
            </View>
            <View style={styles.developerInfo}>
              <Text style={styles.developerName}>{developer}</Text>
              <Text style={styles.developerRole}>Team Member</Text>
            </View>
            <Text style={styles.number}>0{index + 1}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, paddingBottom: 40 },
  intro: {
    alignItems: 'center',
    backgroundColor: colors.soft,
    borderRadius: 20,
    padding: 24,
  },
  logo: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: 24,
    color: colors.text,
    textAlign: 'center',
    marginTop: 16,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.text,
    marginTop: 28,
    marginBottom: 12,
  },
  developerList: { gap: 10 },
  developerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 14,
    ...shadow,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  developerInfo: { flex: 1, marginLeft: 12 },
  developerName: { fontFamily: fonts.bold, fontSize: 16, color: colors.text },
  developerRole: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, marginTop: 3 },
  number: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary },
});
