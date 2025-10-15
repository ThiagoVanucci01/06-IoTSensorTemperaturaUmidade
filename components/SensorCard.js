import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

const SensorCards = (props) => {
  const theme = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.cardHeader}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>{props.icon}</Text>
        </View>
        <Text style={styles.cardTitle}>{props.title}</Text>
      </View>

      {/* Valor principal */}
      <View style={styles.valueDisplay}>
        <Text style={styles.value}>
          {props.value !== null ? props.value.toFixed(1) : "--"}
        </Text>
        <Text style={styles.unit}>{props.unit}</Text>
      </View>

      {/* Barra de progresso */}
      <View style={styles.progressBar}>
        <View style={styles.progressFill} />
      </View>

      {/* Estatísticas */}
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Mínima</Text>
          <Text style={styles.statValue}>
            {props.min !== null
              ? `${props.min.toFixed(1)}${props.unit}`
              : `--${props.unit}`}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Máxima</Text>
          <Text style={styles.statValue}>
            {props.max !== null
              ? `${props.max.toFixed(1)}${props.unit}`
              : `--${props.unit}`}
          </Text>
        </View>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
  StyleSheet.create({
    card: {
      flex: 1,
      backgroundColor: theme.card,
      padding: 20,
      borderRadius: 16,
      marginTop: 10,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
    },
    cardHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
    },
    icon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.primary,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 10,
    },
    iconText: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "bold",
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "bold",
      color: theme.text,
    },
    valueDisplay: {
      flexDirection: "row",
      alignItems: "flex-end",
      marginBottom: 10,
    },
    value: {
      fontSize: 32,
      fontWeight: "bold",
      color: theme.text,
    },
    unit: {
      fontSize: 16,
      marginLeft: 4,
      color: theme.subText,
    },
    progressBar: {
      height: 8,
      backgroundColor: theme.border,
      borderRadius: 4,
      overflow: "hidden",
      marginBottom: 12,
    },
    progressFill: {
      width: "60%", // depois pode ser dinâmico com base no valor
      height: "100%",
      backgroundColor: theme.primary,
    },
    stats: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    stat: {
      alignItems: "center",
    },
    statLabel: {
      fontSize: 14,
      color: theme.subText,
    },
    statValue: {
      fontSize: 16,
      fontWeight: "bold",
      color: theme.text,
    },
  });

export default memo(SensorCards);
