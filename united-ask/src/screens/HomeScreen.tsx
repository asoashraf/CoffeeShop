import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const gameModes = [
  {
    title: "Name 10",
    description:
      "Players take turns naming 10 players that match a condition. Each has 3 mistakes or a time limit. Two rounds plus a tiebreaker if needed.",
  },
  {
    title: "Risk Mode",
    description:
      "Pick a topic (Premier League, World Cup, etc.) and a difficulty (10-20-30 points). Each player gets 30 seconds; incorrect answers pass the turn.",
  },
  {
    title: "Who Am I?",
    description:
      "Guess the player from clues. A hint appears at 15 seconds. If no one answers in 30 seconds, the question is skipped.",
  },
  {
    title: "General Trivia",
    description:
      "General football questions with the same timer and hint flow as Who Am I?",
  },
  {
    title: "Pick a Card",
    description:
      "Choose a topic you excel at. Answer the most questions in 5 minutes; points scale with difficulty.",
  },
];

const features = [
  {
    title: "Profiles & Avatars",
    description:
      "Sign in via mobile or Google. View 4 months of game history, choose a basic avatar, and unlock more with coins or achievements.",
  },
  {
    title: "Store & Freemium",
    description:
      "Buy bundles, avatars, emotes, and hints using coins. Remove ads with coins. Purchases complete in an external webpage.",
  },
  {
    title: "Emotes",
    description:
      "React after a game (win/loss). Emotes are visible for 10 seconds and can’t be skipped.",
  },
  {
    title: "Leaderboards",
    description:
      "Global and category-based rankings for public matches.",
  },
  {
    title: "Match Rules",
    description:
      "Public matches affect ranking (win = points, loss = -10). Private matches don’t affect ranking.",
  },
  {
    title: "Penalties",
    description:
      "If a player leaves, they have 10 seconds to return. If not, they forfeit, lose points, and are banned for 20 minutes.",
  },
];

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.title}>United Ask</Text>
          <Text style={styles.subtitle}>
            Online + offline football trivia game for iOS and Android.
          </Text>
          <View style={styles.statusPills}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>Online Ranked</Text>
            </View>
            <View style={styles.pill}>
              <Text style={styles.pillText}>Private Matches</Text>
            </View>
            <View style={styles.pill}>
              <Text style={styles.pillText}>Offline Party</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Game Modes</Text>
          <Text style={styles.sectionSubtitle}>
            Fast sessions with skill-based scoring and shared rules.
          </Text>
          {gameModes.map((mode) => (
            <View key={mode.title} style={styles.card}>
              <Text style={styles.cardTitle}>{mode.title}</Text>
              <Text style={styles.cardBody}>{mode.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Core Features</Text>
          {features.map((feature) => (
            <View key={feature.title} style={styles.cardAlt}>
              <Text style={styles.cardTitle}>{feature.title}</Text>
              <Text style={styles.cardBody}>{feature.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Match Flow Snapshot</Text>
          <View style={styles.flowRow}>
            <View style={styles.flowStep}>
              <Text style={styles.flowLabel}>Queue</Text>
              <Text style={styles.flowText}>Find opponent or invite a friend</Text>
            </View>
            <View style={styles.flowStep}>
              <Text style={styles.flowLabel}>Round 1</Text>
              <Text style={styles.flowText}>Mode-specific questions + timer</Text>
            </View>
          </View>
          <View style={styles.flowRow}>
            <View style={styles.flowStep}>
              <Text style={styles.flowLabel}>Round 2</Text>
              <Text style={styles.flowText}>Swap turns + track points</Text>
            </View>
            <View style={styles.flowStep}>
              <Text style={styles.flowLabel}>Tiebreaker</Text>
              <Text style={styles.flowText}>Sudden death if scores match</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A0F1F",
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    gap: 24,
  },
  hero: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: "#141B2D",
    gap: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#F4F7FF",
  },
  subtitle: {
    color: "#B9C2DD",
    fontSize: 16,
    lineHeight: 22,
  },
  statusPills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    backgroundColor: "#1F2940",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  pillText: {
    color: "#A2E0FF",
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#F4F7FF",
  },
  sectionSubtitle: {
    color: "#B9C2DD",
  },
  card: {
    backgroundColor: "#1A2238",
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  cardAlt: {
    backgroundColor: "#11182C",
    borderRadius: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#1E2845",
  },
  cardTitle: {
    color: "#F4F7FF",
    fontSize: 16,
    fontWeight: "700",
  },
  cardBody: {
    color: "#B9C2DD",
    fontSize: 14,
    lineHeight: 20,
  },
  flowRow: {
    flexDirection: "row",
    gap: 12,
  },
  flowStep: {
    flex: 1,
    backgroundColor: "#141B2D",
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  flowLabel: {
    color: "#A2E0FF",
    fontWeight: "700",
  },
  flowText: {
    color: "#B9C2DD",
    fontSize: 13,
    lineHeight: 18,
  },
});

export default HomeScreen;
