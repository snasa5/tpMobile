// ---------------------------------------------------------
// File: mobile/app/matches/[id].tsx
// Description: Match details + predictions (interactive UI)
// ---------------------------------------------------------

import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import Header from "../../components/ui/Header";
import Button from "../../components/ui/Button";
import { MatchesService } from "../../lib/services/matches";
import { PredictionsService } from "../../lib/services/predictions";

export default function MatchDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [match, setMatch] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const m = await MatchesService.getById(String(id));
        const p = await PredictionsService.getForMatch(String(id));
        setMatch(m);
        setPrediction(p?.userPrediction || null);
      } catch {
        setMatch(null);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleSubmitPrediction() {
    try {
      setSubmitting(true);
      await PredictionsService.submit(String(id), { prediction });
      Alert.alert("Saved", "Your prediction has been submitted.");
    } catch {
      Alert.alert("Error", "Unable to submit prediction.");
    } finally {
      setSubmitting(false);
    }
  }

  function renderOption(label, value) {
    const selected = prediction === value;
    return (
      <TouchableOpacity
        style={[styles.option, selected && styles.optionSelected]}
        onPress={() => setPrediction(value)}
      >
        <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!match) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Unable to load match details</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title={`${match.homeTeam} vs ${match.awayTeam}`}
        subtitle="Match details"
      />

      <Text style={styles.label}>Kickoff</Text>
      <Text style={styles.value}>{match.kickoffTime}</Text>

      <Text style={styles.label}>League</Text>
      <Text style={styles.value}>{match.league}</Text>

      <Text style={styles.label}>Your Prediction</Text>

      <View style={styles.optionsRow}>
        {renderOption(match.homeTeam, "HOME")}
        {renderOption("Draw", "DRAW")}
        {renderOption(match.awayTeam, "AWAY")}
      </View>

      <Button
        title={submitting ? "Submitting..." : "Submit Prediction"}
        onPress={handleSubmitPrediction}
        style={{ marginTop: 30 }}
        disabled={submitting || !prediction}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  error: { color: "red", fontSize: 16 },
  label: { marginTop: 20, fontSize: 16, fontWeight: "600" },
  value: { marginTop: 4, fontSize: 16, color: "#444" },

  optionsRow: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between"
  },

  option: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
    width: "30%",
    alignItems: "center"
  },

  optionSelected: {
    backgroundColor: "#007AFF",
    borderColor: "#007AFF"
  },

  optionText: {
    fontSize: 16,
    color: "#333"
  },

  optionTextSelected: {
    color: "#fff",
    fontWeight: "600"
  }
});
