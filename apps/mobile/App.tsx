import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { colors, radius, spacing, text } from "./src/theme";
import { api, getToken, rowsOf, signIn, signOut, type User } from "./src/api";

const TABS = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "map", label: "Map", icon: "◎" },
  { id: "farm", label: "My Farm", icon: "❦" },
  { id: "alerts", label: "Alerts", icon: "!" },
  { id: "ai", label: "Assistant", icon: "✦" },
  { id: "insurance", label: "Insurance", icon: "⌗" },
  { id: "loans", label: "Loans", icon: "₭" },
  { id: "market", label: "Market", icon: "⇄" },
  { id: "profile", label: "Profile", icon: "◍" },
] as const;

type TabID = (typeof TABS)[number]["id"];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [booting, setBooting] = useState(true);
  const [tab, setTab] = useState<TabID>("home");

  useEffect(() => {
    let active = true;
    (async () => {
      const token = await getToken();
      if (token) {
        try {
          const me = await api.get<{ user: User }>("/auth/me");
          if (active) setUser(me.user);
        } catch {
          await signOut();
        }
      }
      if (active) setBooting(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  if (booting) {
    return (
      <SafeAreaView style={styles.center}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator color={colors.accent} size="large" />
        <Text style={[text.muted, { marginTop: spacing.md }]}>Opening ClimateOS…</Text>
      </SafeAreaView>
    );
  }

  if (!user) return <LoginScreen onSignedIn={setUser} />;

  return (
    <SafeAreaView style={styles.shell}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>ClimateOS Africa</Text>
          <Text style={text.h2}>{TABS.find((item) => item.id === tab)?.label}</Text>
        </View>
        <View style={styles.tenantPill}>
          <Text style={styles.tenantText}>{user.role}</Text>
        </View>
      </View>

      <View style={styles.body}>
        {tab === "home" && <HomeScreen user={user} />}
        {tab === "map" && <MapScreen />}
        {tab === "farm" && <FarmScreen />}
        {tab === "alerts" && <AlertsScreen />}
        {tab === "ai" && <AssistantScreen user={user} />}
        {tab === "insurance" && <InsuranceScreen />}
        {tab === "loans" && <LoansScreen />}
        {tab === "market" && <MarketScreen />}
        {tab === "profile" && <ProfileScreen user={user} onSignOut={() => setUser(null)} />}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabBar}
        contentContainerStyle={styles.tabBarContent}
      >
        {TABS.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => setTab(item.id)}
            style={[styles.tab, tab === item.id && styles.tabActive]}
            accessibilityRole="tab"
            accessibilityState={{ selected: tab === item.id }}
          >
            <Text style={[styles.tabIcon, tab === item.id && { color: colors.accent }]}>{item.icon}</Text>
            <Text style={[styles.tabLabel, tab === item.id && { color: colors.accent }]}>{item.label}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function LoginScreen({ onSignedIn }: { onSignedIn: (user: User) => void }) {
  const [identifier, setIdentifier] = useState("farmer@climateos.africa");
  const [password, setPassword] = useState("DemoFarmer2026!");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      onSignedIn(await signIn(identifier, password));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.shell}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.loginBody}>
        <Text style={styles.eyebrow}>ClimateOS Africa</Text>
        <Text style={text.title}>Your farm, weather and market in one place.</Text>
        <Text style={[text.muted, { marginTop: spacing.sm }]}>
          Sign in with the same account you use on the web platform.
        </Text>

        <View style={[styles.card, { marginTop: spacing.xl }]}>
          <Field label="Email or phone" value={identifier} onChangeText={setIdentifier} autoCapitalize="none" />
          <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry />
          {error && <Text style={styles.error}>{error}</Text>}
          <Pressable style={styles.primaryButton} onPress={submit} disabled={busy} accessibilityRole="button">
            <Text style={styles.primaryButtonText}>{busy ? "Signing in…" : "Sign in"}</Text>
          </Pressable>
        </View>
        <Text style={[text.small, { marginTop: spacing.lg }]}>
          Demo farmer: farmer@climateos.africa / DemoFarmer2026!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function HomeScreen({ user }: { user: User }) {
  const [weather, setWeather] = useState<Record<string, unknown> | null>(null);
  const [alerts, setAlerts] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [weatherResult, alertResult] = await Promise.all([
        api.get<Record<string, unknown>>("/integrations/weather?county=Nakuru").catch(() => null),
        api.get<unknown>("/climatepulse/alerts").catch(() => []),
      ]);
      setWeather(weatherResult);
      setAlerts(rowsOf(alertResult));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const current = (weather?.current ?? {}) as Record<string, unknown>;
  const county = String(weather?.county ?? "Nakuru");

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.muted}>Karibu, {user.email.split("@")[0]}</Text>
      <Text style={text.title}>Live weather for {county}</Text>

      {loading ? (
        <ActivityIndicator color={colors.accent} style={{ marginTop: spacing.xl }} />
      ) : (
        <>
          <View style={[styles.card, { marginTop: spacing.lg }]}>
            <View style={styles.metricRow}>
              <Metric label="Temperature" value={`${current.tempC ?? "—"}°C`} />
              <Metric label="Humidity" value={`${current.humidityPct ?? "—"}%`} />
            </View>
            <View style={[styles.metricRow, { marginTop: spacing.md }]}>
              <Metric label="Rainfall" value={`${current.rainfallMm ?? "—"} mm`} />
              <Metric label="Wind" value={`${current.windKph ?? "—"} km/h`} />
            </View>
          </View>

          <View style={[styles.card, { marginTop: spacing.lg }]}>
            <Text style={text.h2}>Alerts</Text>
            {alerts.length === 0 && <Text style={[text.muted, { marginTop: spacing.sm }]}>No alerts right now.</Text>}
            {alerts.slice(0, 3).map((alert, index) => (
              <View key={String(alert.id ?? index)} style={styles.row}>
                <Text style={styles.rowTitle}>{String(alert.message ?? alert.title ?? "Alert")}</Text>
                <Text style={styles.rowMeta}>
                  {String(alert.severity ?? "info")} · {String(alert.county ?? county)}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={text.h2}>Today&apos;s priority</Text>
            <Text style={[text.body, { marginTop: spacing.sm }]}>
              Check soil moisture before irrigation, and list any ready produce in the market.
            </Text>
          </View>
        </>
      )}
    </ScrollView>
  );
}

function MapScreen() {
  const layers = [
    { label: "Rainfall", tone: colors.sky, value: "62 mm" },
    { label: "Drought", tone: colors.accent, value: "Watch" },
    { label: "Flood", tone: colors.danger, value: "Low" },
    { label: "Forest", tone: colors.ok, value: "Stable" },
  ];
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.muted}>GIS preview · Nakuru County</Text>
      <Text style={text.title}>Risk map</Text>
      <View style={styles.mapCanvas}>
        <View style={[styles.mapDot, { top: "30%", left: "38%", backgroundColor: colors.accent }]} />
        <View style={[styles.mapDot, { top: "58%", left: "62%", backgroundColor: colors.sky }]} />
        <View style={[styles.mapDot, { top: "42%", left: "72%", backgroundColor: colors.danger }]} />
        <Text style={styles.mapCaption}>Farm plot · water point · risk zone</Text>
      </View>
      <View style={{ marginTop: spacing.lg, gap: spacing.sm }}>
        {layers.map((layer) => (
          <View key={layer.label} style={styles.row}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: spacing.sm }}>
              <View style={[styles.legendDot, { backgroundColor: layer.tone }]} />
              <Text style={styles.rowTitle}>{layer.label}</Text>
            </View>
            <Text style={styles.rowMeta}>{layer.value}</Text>
          </View>
        ))}
      </View>
      <Text style={[text.small, { marginTop: spacing.lg }]}>
        Production builds swap this preview for react-native-maps with the platform layer catalog.
      </Text>
    </ScrollView>
  );
}

function FarmScreen() {
  const [farms, setFarms] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api
      .get<unknown>("/climateshield/farms")
      .then((result) => setFarms(rowsOf(result)))
      .catch(() => setFarms([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>My farm</Text>
      {loading && <ActivityIndicator color={colors.accent} style={{ marginTop: spacing.xl }} />}
      {!loading && farms.length === 0 && (
        <View style={[styles.card, { marginTop: spacing.lg }]}>
          <Text style={text.muted}>No farm registered yet. Add one from the web app or with a field officer.</Text>
        </View>
      )}
      {farms.map((farm, index) => (
        <View key={String(farm.id ?? index)} style={styles.card}>
          <Text style={styles.rowTitle}>{String(farm.name ?? "Farm")}</Text>
          <Text style={styles.rowMeta}>
            {String(farm.county ?? "—")} · {String(farm.areaHa ?? "—")} ha
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

function AlertsScreen() {
  const [alerts, setAlerts] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    api
      .get<unknown>("/climatepulse/alerts")
      .then((result) => setAlerts(rowsOf(result)))
      .catch(() => setAlerts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>Alerts</Text>
      {loading && <ActivityIndicator color={colors.accent} style={{ marginTop: spacing.xl }} />}
      {!loading && alerts.length === 0 && <Text style={[text.muted, { marginTop: spacing.lg }]}>No alerts.</Text>}
      {alerts.map((alert, index) => (
        <View key={String(alert.id ?? index)} style={styles.card}>
          <Text style={styles.rowTitle}>{String(alert.message ?? alert.title ?? "Alert")}</Text>
          <Text style={styles.rowMeta}>
            {String(alert.severity ?? "info")} · {String(alert.county ?? "—")}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

function AssistantScreen({ user }: { user: User }) {
  const [question, setQuestion] = useState("Should I plant maize this week?");
  const [answer, setAnswer] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async () => {
    setBusy(true);
    setError(null);
    try {
      const result = await api.post<{ answer: string }>("/integrations/ai/advise", {
        question,
        county: "Nakuru",
        crop: "maize",
        lang: user.language === "sw" ? "sw" : "en",
      });
      setAnswer(result.answer);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The assistant is unavailable");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>AI assistant</Text>
      <Text style={text.muted}>Ask about weather, planting, pests, finance or markets.</Text>
      <View style={[styles.card, { marginTop: spacing.lg }]}>
        <Text style={styles.fieldLabel}>Question</Text>
        <TextInput
          style={styles.input}
          value={question}
          onChangeText={setQuestion}
          multiline
          placeholder="What should I do this week?"
          placeholderTextColor={colors.muted}
        />
        <Pressable style={styles.primaryButton} onPress={ask} disabled={busy} accessibilityRole="button">
          <Text style={styles.primaryButtonText}>{busy ? "Thinking…" : "Ask"}</Text>
        </Pressable>
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
      {answer && (
        <View style={styles.card}>
          <Text style={styles.rowTitle}>Advice</Text>
          <Text style={[text.body, { marginTop: spacing.sm }]}>{answer}</Text>
        </View>
      )}
    </ScrollView>
  );
}

function InsuranceScreen() {
  const [policies, setPolicies] = useState<Record<string, unknown>[]>([]);
  useEffect(() => {
    api
      .get<unknown>("/climateinsurance/crop-policies")
      .then((result) => setPolicies(rowsOf(result)))
      .catch(() => setPolicies([]));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>Insurance</Text>
      {policies.length === 0 && (
        <Text style={[text.muted, { marginTop: spacing.lg }]}>No crop policies yet.</Text>
      )}
      {policies.map((policy, index) => (
        <View key={String(policy.id ?? index)} style={styles.card}>
          <Text style={styles.rowTitle}>{String(policy.crop ?? "Crop policy")}</Text>
          <Text style={styles.rowMeta}>
            Cover {String(policy.sumInsured ?? "—")} · Premium {String(policy.premium ?? "—")}
          </Text>
          <Text style={styles.rowMeta}>{String(policy.status ?? "quoted")}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function LoansScreen() {
  const [loans, setLoans] = useState<Record<string, unknown>[]>([]);
  useEffect(() => {
    api
      .get<unknown>("/climatefinance/loans")
      .then((result) => setLoans(rowsOf(result)))
      .catch(() => setLoans([]));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>Loans</Text>
      {loans.length === 0 && <Text style={[text.muted, { marginTop: spacing.lg }]}>No loan applications yet.</Text>}
      {loans.map((loan, index) => (
        <View key={String(loan.id ?? index)} style={styles.card}>
          <Text style={styles.rowTitle}>
            {String(loan.currency ?? "KES")} {String(loan.principal ?? "—")}
          </Text>
          <Text style={styles.rowMeta}>
            {String(loan.purpose ?? "—")} · {String(loan.status ?? "review")}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

function MarketScreen() {
  const [listings, setListings] = useState<Record<string, unknown>[]>([]);
  useEffect(() => {
    api
      .get<unknown>("/climatemarket/listings")
      .then((result) => setListings(rowsOf(result)))
      .catch(() => setListings([]));
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>Market</Text>
      {listings.length === 0 && <Text style={[text.muted, { marginTop: spacing.lg }]}>No listings yet.</Text>}
      {listings.map((listing, index) => (
        <View key={String(listing.id ?? index)} style={styles.card}>
          <Text style={styles.rowTitle}>{String(listing.commodity ?? "Produce")}</Text>
          <Text style={styles.rowMeta}>
            {String(listing.quantityKg ?? "—")} kg · {String(listing.pricePerKg ?? "—")} / kg
          </Text>
          <Text style={styles.rowMeta}>{String(listing.status ?? "open")}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

function ProfileScreen({ user, onSignOut }: { user: User; onSignOut: () => void }) {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>Profile</Text>
      <View style={[styles.card, { marginTop: spacing.lg }]}>
        <Row label="Account" value={user.email} />
        <Row label="Role" value={user.role} />
        <Row label="Tenant" value={user.tenantId} />
        <Row label="Language" value={user.language ?? "en"} />
      </View>
      <Pressable
        style={[styles.primaryButton, { marginTop: spacing.lg, backgroundColor: colors.danger }]}
        onPress={async () => {
          await signOut();
          onSignOut();
        }}
        accessibilityRole="button"
      >
        <Text style={styles.primaryButtonText}>Sign out</Text>
      </Pressable>
      <Text style={[text.small, { marginTop: spacing.lg }]}>
        Offline queue and replay are provided by the web PWA; the mobile build caches the last
        successful response and retries writes when connectivity returns.
      </Text>
    </ScrollView>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Text style={text.small}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
    </View>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileRow}>
      <Text style={text.muted}>{label}</Text>
      <Text style={[text.body, { flexShrink: 1, textAlign: "right" }]}>{value}</Text>
    </View>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
  autoCapitalize?: "none" | "sentences";
}) {
  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={styles.fieldLabel}>{props.label}</Text>
      <TextInput
        style={styles.input}
        value={props.value}
        onChangeText={props.onChangeText}
        secureTextEntry={props.secureTextEntry}
        autoCapitalize={props.autoCapitalize}
        placeholderTextColor={colors.muted}
      />
    </View>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  center: { flex: 1, backgroundColor: colors.bg, alignItems: "center", justifyContent: "center" },
  shell: { flex: 1, backgroundColor: colors.bg },
  loginBody: { padding: spacing.xl, paddingTop: spacing.xl * 2 },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  eyebrow: { fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: colors.muted, marginBottom: 2 },
  tenantPill: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  tenantText: { fontSize: 11, color: colors.accent, fontWeight: "700", textTransform: "capitalize" },
  body: { flex: 1 },
  screen: { padding: spacing.lg, paddingBottom: spacing.xl * 2 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  metricRow: { flexDirection: "row", gap: spacing.lg },
  metricValue: { fontSize: 28, fontWeight: "800", color: colors.text, marginTop: 2 },
  row: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    marginTop: spacing.sm,
  },
  rowTitle: { fontSize: 14, fontWeight: "700", color: colors.text },
  rowMeta: { fontSize: 12, color: colors.muted, marginTop: 2 },
  fieldLabel: { fontSize: 11, fontWeight: "700", color: colors.muted, marginBottom: 4 },
  input: {
    minHeight: 46,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    fontSize: 14,
  },
  primaryButton: {
    minHeight: 46,
    borderRadius: radius.sm,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.sm,
  },
  primaryButtonText: { fontSize: 14, fontWeight: "800", color: "#1A1024" },
  error: { color: colors.danger, fontSize: 13, marginTop: spacing.sm },
  mapCanvas: {
    height: 280,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: spacing.md,
    position: "relative",
    overflow: "hidden",
  },
  mapDot: { position: "absolute", width: 16, height: 16, borderRadius: 8 },
  mapCaption: {
    position: "absolute",
    bottom: spacing.md,
    left: spacing.md,
    fontSize: 11,
    color: colors.muted,
  },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tabBar: {
    maxHeight: 74,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tabBarContent: { paddingHorizontal: spacing.sm, paddingVertical: spacing.sm, gap: spacing.xs },
  tab: {
    width: Math.max(64, (width - spacing.lg) / 5),
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    borderRadius: radius.sm,
  },
  tabActive: { backgroundColor: colors.accentSoft },
  tabIcon: { fontSize: 16, color: colors.muted },
  tabLabel: { fontSize: 10, color: colors.muted, marginTop: 2 },
});
