"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Lang = "en" | "sw";

type Entry = { en: string; sw: string };

const DICT: Record<string, Entry> = {
  "brand.name": { en: "ClimateOS · Africa", sw: "ClimateOS · Afrika" },
  "brand.tagline": { en: "The Living Land", sw: "Ardhi Hai" },
  "nav.skip": { en: "Skip to main content", sw: "Ruka hadi maudhui makuu" },
  "nav.allModules": { en: "All modules", sw: "Moduli zote" },
  "nav.ask": { en: "Ask", sw: "Uliza" },
  "nav.close": { en: "Close", sw: "Funga" },
  "nav.menu": { en: "All modules", sw: "Moduli zote" },
  "nav.home": { en: "ClimateOS Africa home", sw: "Nyumbani kwa ClimateOS Afrika" },
  "nav.language": { en: "Language", sw: "Lugha" },
  "action.signIn": { en: "Sign in", sw: "Ingia" },
  "action.signOut": { en: "Sign out", sw: "Toka" },
  "action.register": { en: "Create account", sw: "Fungua akaunti" },
  "action.retry": { en: "Try again", sw: "Jaribu tena" },
  "action.refresh": { en: "Refresh", sw: "Sasisha" },
  "action.save": { en: "Save", sw: "Hifadhi" },
  "action.saving": { en: "Saving…", sw: "Inahifadhi…" },
  "action.cancel": { en: "Cancel", sw: "Ghairi" },
  "action.newRecord": { en: "Add record", sw: "Ongeza rekodi" },
  "action.viewDetails": { en: "View details", sw: "Ona maelezo" },
  "state.loading": { en: "Loading live data…", sw: "Inapakia data halisi…" },
  "state.error": { en: "We could not reach the server.", sw: "Hatukuweza kufikia seva." },
  "state.offline": {
    en: "You are offline. Your changes are saved and will sync.",
    sw: "Hauko mtandaoni. Mabadiliko yamehifadhiwa na yatasawazishwa.",
  },
  "state.empty": { en: "No records yet.", sw: "Hakuna rekodi bado." },
  "state.queued": {
    en: "Saved offline. It will sync when you reconnect.",
    sw: "Imehifadhiwa nje ya mtandao. Itasawazishwa utakapounganishwa.",
  },
  "state.signInToAdd": {
    en: "Sign in to add a record.",
    sw: "Ingia ili kuongeza rekodi.",
  },
  "state.readOnlyRole": {
    en: "Your role has read-only access to this module.",
    sw: "Jukumu lako lina ruhusa ya kusoma tu kwenye moduli hii.",
  },
  "live.title": { en: "Live records", sw: "Rekodi halisi" },
  "live.subtitle": {
    en: "Read and write directly to your tenant database.",
    sw: "Soma na uandike moja kwa moja kwenye hifadhidata yako.",
  },
  "console.title": { en: "Admin console", sw: "Dashibodi ya msimamizi" },
  "console.operatorsOnly": {
    en: "Sign in with an operator account to use the admin console.",
    sw: "Ingia na akaunti ya msimamizi kutumia dashibodi hii.",
  },
  "console.exportCsv": { en: "Export CSV", sw: "Pakua CSV" },
  "console.security": { en: "Security", sw: "Usalama" },
  "console.securityBody": {
    en: "Multi-factor authentication and audit trails are enforced server-side. Exports are scoped to your tenant.",
    sw: "Uthibitishaji wa hatua mbili na kumbukumbu za ukaguzi zinasimamiwa na seva. Vipakuliwa ni vya shirika lako tu.",
  },
  "ask.title": { en: "Ask ClimateAI", sw: "Uliza ClimateAI" },
  "ask.question": { en: "Your question", sw: "Swali lako" },
  "ask.placeholder": {
    en: "e.g. When will it rain?",
    sw: "mf. Mvua itanyesha lini?",
  },
  "ask.thinking": { en: "Thinking…", sw: "Inafikiri…" },
  "ask.hint": {
    en: "English or Kiswahili · Esc to close",
    sw: "Kiingereza au Kiswahili · Esc kufunga",
  },
  "consent.title": { en: "Your data, your choice", sw: "Data yako, chaguo lako" },
  "consent.body": {
    en: "We use essential storage to keep you signed in and anonymous analytics to improve the service. You can change this at any time.",
    sw: "Tunatumia hifadhi ya lazima ili uendelee kuingia na takwimu zisizo na jina kuboresha huduma. Unaweza kubadilisha wakati wowote.",
  },
  "consent.accept": { en: "Accept analytics", sw: "Kubali takwimu" },
  "consent.essential": { en: "Essential only", sw: "Muhimu pekee" },
  "moment.now": { en: "Now", sw: "Sasa" },
  "moment.rain": { en: "In 2 weeks", sw: "Baada ya wiki 2" },
  "moment.harvest": { en: "Harvest", sw: "Mavuno" },
  "moment.next": { en: "Next season", sw: "Msimu ujao" },
  "home.greeting": { en: "The Living Land", sw: "Ardhi Hai" },
  "home.habari": { en: "Hello", sw: "Habari" },
  "home.signInPrompt": {
    en: "Sign in for advice for your farm",
    sw: "Ingia kupata ushauri wa shamba lako",
  },
  "home.liveWeather": { en: "Live weather", sw: "Hali ya hewa halisi" },
  "home.soil": { en: "Soil moisture", sw: "Unyevu wa udongo" },
  "home.rain": { en: "Rain (5 days)", sw: "Mvua (siku 5)" },
  "home.temp": { en: "Temperature", sw: "Joto" },
  "home.humidity": { en: "Humidity", sw: "Unyevu wa hewa" },
  "home.wind": { en: "Wind", sw: "Upepo" },
  "home.offlineAdvice": { en: "Advice", sw: "Ushauri" },
  "home.weatherUnavailable": {
    en: "Live weather is unavailable. Showing saved advice.",
    sw: "Hali ya hewa halisi haipatikani. Tunaonyesha ushauri uliohifadhiwa.",
  },
  "home.weatherSource": { en: "Live weather", sw: "Hali ya hewa halisi" },
  "home.signInForFarm": {
    en: "Sign in for advice for your farm",
    sw: "Ingia kupata ushauri wa shamba lako",
  },
  "home.guest": { en: "Guest farmer", sw: "Mkulima mgeni" },
  "home.announce.now": {
    en: "Now. The dry season holds; irrigation is advised.",
    sw: "Sasa. Kiangazi kinaendelea; umwagiliaji unashauriwa.",
  },
  "home.announce.rain": {
    en: "Rain is coming in two weeks. Prepare your fields.",
    sw: "Mvua inakuja baada ya wiki mbili. Andaa shamba lako.",
  },
  "home.announce.harvest": {
    en: "Harvest season. Buyers are active.",
    sw: "Msimu wa mavuno. Wanunuzi wako hai.",
  },
  "home.announce.next": {
    en: "Next season. Time to plan and renew.",
    sw: "Msimu ujao. Wakati wa kupanga na kusasisha.",
  },
  "home.now.eyebrow": { en: "ClimatePulse · Sky", sw: "ClimatePulse · Anga" },
  "home.rain.eyebrow": { en: "ClimatePulse · Forecast", sw: "ClimatePulse · Utabiri" },
  "home.harvest.eyebrow": { en: "ClimateMarket · Prices", sw: "ClimateMarket · Bei" },
  "home.next.eyebrow": { en: "ClimateFinance · Planning", sw: "ClimateFinance · Mipango" },
  "home.now.headline": {
    en: "Rain is holding. Your plot is at watch level.",
    sw: "Mvua imesimama. Shamba lako liko katika tahadhari.",
  },
  "home.now.explanation": {
    en: "No rain today. Check your irrigation and watch for heat stress on maize.",
    sw: "Hakuna mvua leo. Angalia umwagiliaji na uangalie msongo wa joto kwenye mahindi.",
  },
  "home.now.card1.title": {
    en: "Drought watch — Turkana",
    sw: "Tahadhari ya ukame — Turkana",
  },
  "home.now.card1.body": {
    en: "Example: rainfall 40% below normal. Check the live weather panel before acting.",
    sw: "Mfano: mvua 40% chini ya kawaida. Angalia paneli ya hali ya hewa halisi kabla ya kuchukua hatua.",
  },
  "home.now.card2.title": {
    en: "Irrigation advised",
    sw: "Umwagiliaji unashauriwa",
  },
  "home.now.card2.body": {
    en: "Soil moisture is low. Water your plot early in the morning.",
    sw: "Unyevu wa udongo uko chini. Mwagilia shamba lako asubuhi na mapema.",
  },
  "home.rain.headline": {
    en: "Rain is coming in two weeks.",
    sw: "Mvua inakuja baada ya wiki mbili.",
  },
  "home.rain.explanation": {
    en: "Prepare your fields now. Expect 45 mm over five days and plant in the first week.",
    sw: "Andaa shamba lako sasa. Tarajia mm 45 kwa siku tano na panda wiki ya kwanza.",
  },
  "home.rain.card1.title": {
    en: "Planting window opens",
    sw: "Dirisha la kupanda linafunguka",
  },
  "home.rain.card1.body": {
    en: "Maize and beans — plant in the first week after the rain starts.",
    sw: "Mahindi na maharagwe — panda wiki ya kwanza baada ya mvua kuanza.",
  },
  "home.rain.card2.title": {
    en: "Input loan — example",
    sw: "Mkopo wa pembejeo — mfano",
  },
  "home.rain.card2.body": {
    en: "Example: KES 25,000 for seeds and fertilizer. Applying does not guarantee approval.",
    sw: "Mfano: KES 25,000 kwa mbegu na mbolea. Kuomba hakuhakikishi kuidhinishwa.",
  },
  "home.harvest.headline": {
    en: "Example: maize asking price is KES 85 a kilo.",
    sw: "Mfano: bei ya kuomba ya mahindi ni KES 85 kwa kilo.",
  },
  "home.harvest.explanation": {
    en: "Example asking prices from open listings. They are not completed transaction prices.",
    sw: "Mfano wa bei za kuomba kutoka matangazo wazi. Si bei za miamala iliyokamilika.",
  },
  "home.harvest.card1.title": {
    en: "Forward contract — maize",
    sw: "Mkataba wa mbele — mahindi",
  },
  "home.harvest.card1.body": {
    en: "Example order: 5,000 kg at KES 90 per kilo. A match is not a guaranteed sale.",
    sw: "Mfano wa oda: kilo 5,000 kwa KES 90 kwa kilo. Ulinganifu si mauzo yenye uhakika.",
  },
  "home.harvest.card2.title": {
    en: "Cold-chain truck available",
    sw: "Lori la mnyororo wa baridi linapatikana",
  },
  "home.harvest.card2.body": {
    en: "Book a three-ton truck to move your harvest safely.",
    sw: "Weka lori la tani tatu kusafirisha mazao yako salama.",
  },
  "home.next.headline": {
    en: "Plan for next season.",
    sw: "Panga msimu ujao.",
  },
  "home.next.explanation": {
    en: "Renew insurance, save for inputs, and book carbon verification before March.",
    sw: "Sasisha bima, weka akiba ya pembejeo, na book uthibitisho wa kaboni kabla ya Machi.",
  },
  "home.next.card1.title": {
    en: "Policy renewal due",
    sw: "Muda wa kusasisha bima",
  },
  "home.next.card1.body": {
    en: "Your drought cover ends in 30 days. Renew now to stay protected.",
    sw: "Bima yako ya ukame inaisha baada ya siku 30. Sasisha sasa uendelee kulindwa.",
  },
  "home.next.card2.title": {
    en: "Carbon records",
    sw: "Rekodi za kaboni",
  },
  "home.next.card2.body": {
    en: "Example: credits stay non-tradable until a verifier records a registry name and ID.",
    sw: "Mfano: mikopo haijulikani hadi mthibitishaji aandike jina na namba ya sajili.",
  },
  "action.setSchedule": { en: "Set schedule", sw: "Weka ratiba" },
  "action.getCalendar": { en: "Get calendar", sw: "Pata kalenda" },
  "action.acceptLoan": { en: "Accept loan", sw: "Kubali mkopo" },
  "action.acceptOffer": { en: "Accept offer", sw: "Kubali ofa" },
  "action.bookTruck": { en: "Book truck", sw: "Weka lori" },
  "action.renew": { en: "Renew", sw: "Sasisha" },
  "action.claim": { en: "Claim", sw: "Dai" },
  "auth.signIn": { en: "Sign in", sw: "Ingia" },
  "auth.welcomeBack": {
    en: "Welcome back to the Living Land",
    sw: "Karibu tena katika Ardhi Hai",
  },
  "auth.emailOrPhone": { en: "Email or phone", sw: "Barua pepe au simu" },
  "auth.password": { en: "Password", sw: "Nenosiri" },
  "auth.mfa": { en: "Authenticator code", sw: "Msimbo wa uthibitishaji" },
  "auth.mfaHint": {
    en: "Only if you turned on two-factor authentication.",
    sw: "Ikiwa umeanza uthibitishaji wa hatua mbili.",
  },
  "auth.mfaPlaceholder": { en: "6-digit code", sw: "Msimbo wa tarakimu 6" },
  "auth.signingIn": { en: "Signing in…", sw: "Inaingia…" },
  "auth.remember": { en: "Remember me", sw: "Nikumbuke" },
  "auth.needAccount": { en: "Need an account?", sw: "Unahitaji akaunti?" },
  "auth.newFarmer": { en: "New farmer?", sw: "Mkulima mpya?" },
  "auth.createFree": {
    en: "Create a free account",
    sw: "Fungua akaunti bure",
  },
  "auth.identifierPlaceholder": {
    en: "you@example.com or 0712 345 678",
    sw: "wewe@mfano.com au 0712 345 678",
  },
  "auth.passwordPlaceholder": { en: "Your password", sw: "Nenosiri lako" },
  "auth.errorFallback": {
    en: "Could not sign in. Check your details.",
    sw: "Imeshindwa kuingia. Angalia taarifa zako.",
  },
  "register.title": { en: "Join the Living Land.", sw: "Jiunge na Ardhi Hai." },
  "register.subtitle": {
    en: "Register as a farmer in two minutes. You will get weather alerts, crop advice, loans and buyers for your harvest — even when you are offline.",
    sw: "Jisajili kama mkulima kwa dakika mbili. Utapata tahadhari za hali ya hewa, ushauri wa mazao, mikopo na wanunuzi wa mavuno yako — hata ukiwa nje ya mtandao.",
  },
  "register.fullName": { en: "Full name", sw: "Jina kamili" },
  "register.phone": { en: "Phone (M-Pesa)", sw: "Simu (M-Pesa)" },
  "register.email": { en: "Email", sw: "Barua pepe" },
  "register.password": { en: "Password", sw: "Nenosiri" },
  "register.confirmPassword": {
    en: "Confirm password",
    sw: "Thibitisha nenosiri",
  },
  "register.county": { en: "County", sw: "Kaunti" },
  "register.crop": { en: "Main crop", sw: "Zao kuu" },
  "register.size": {
    en: "Farm size (hectares)",
    sw: "Ukubwa wa shamba (hekta)",
  },
  "register.consent": {
    en: "I agree to my farm data being used for climate alerts.",
    sw: "Nakubali data ya shamba langu itumike kwa tahadhari za tabianchi.",
  },
  "register.terms": {
    en: "I accept the terms of service and privacy policy.",
    sw: "Nakubali masharti ya huduma na sera ya faragha.",
  },
  "register.create": {
    en: "Create my farm account",
    sw: "Fungua akaunti ya shamba langu",
  },
  "register.guest": { en: "Continue as guest", sw: "Endelea kama mgeni" },
  "register.already": { en: "Already registered?", sw: "Umesajiliwa tayari?" },
  "register.signIn": { en: "Sign in", sw: "Ingia" },
  "register.otpTitle": { en: "Check your phone", sw: "Angalia simu yako" },
  "register.otpBody": {
    en: "Enter the six-digit code we sent to",
    sw: "Weka msimbo wa tarakimu sita tuliokutumia kwa",
  },
  "register.otpCode": { en: "Six-digit code", sw: "Msimbo wa tarakimu sita" },
  "register.verify": {
    en: "Verify and enter",
    sw: "Thibitisha na uingie",
  },
  "register.verifying": { en: "Verifying…", sw: "Inathibitisha…" },
  "register.changeDetails": {
    en: "Use a different number",
    sw: "Tumia namba nyingine",
  },
  "register.passwordMismatch": {
    en: "Passwords do not match.",
    sw: "Manenosiri hayafanani.",
  },
  "register.consentRequired": {
    en: "Please accept data use and the terms to continue.",
    sw: "Tafadhali kubali matumizi ya data na masharti.",
  },
  "register.devCode": { en: "Development code", sw: "Msimbo wa maendeleo" },
  "contact.formTitle": { en: "Send a Message", sw: "Tuma Ujumbe" },
  "contact.name": { en: "Full Name", sw: "Jina kamili" },
  "contact.email": { en: "Email", sw: "Barua pepe" },
  "contact.organization": { en: "Organization", sw: "Shirika" },
  "contact.message": { en: "Message", sw: "Ujumbe" },
  "contact.send": { en: "Send Message", sw: "Tuma Ujumbe" },
  "contact.sending": { en: "Sending…", sw: "Inatuma…" },
  "contact.success": {
    en: "Thank you. Our team will reply within one working day.",
    sw: "Asante. Timu yetu itajibu ndani ya siku moja ya kazi.",
  },
  "contact.error": {
    en: "Could not send. Please try again.",
    sw: "Imeshindwa kutuma. Tafadhali jaribu tena.",
  },
  "contact.consent": {
    en: "I agree to be contacted about my message.",
    sw: "Nakubali kuwasiliana nami kuhusu ujumbe wangu.",
  },
  "demo.title": { en: "Request a Demo", sw: "Omba Onyesho" },
  "demo.subtitle": {
    en: "See ClimateOS Africa in action. Our team will contact you within 24 hours to schedule a personalized demo.",
    sw: "Ona ClimateOS Afrika ikifanya kazi. Timu yetu itawasiliana nawe ndani ya saa 24 kupanga onyesho la kibinafsi.",
  },
  "demo.name": { en: "Full Name", sw: "Jina kamili" },
  "demo.email": { en: "Work Email", sw: "Barua pepe ya kazi" },
  "demo.organization": { en: "Organization", sw: "Shirika" },
  "demo.country": { en: "Country", sw: "Nchi" },
  "demo.usecase": { en: "Use Case", sw: "Matumizi" },
  "demo.details": { en: "Additional Details", sw: "Maelezo ya ziada" },
  "demo.send": { en: "Request Demo", sw: "Omba Onyesho" },
  "demo.sending": { en: "Sending…", sw: "Inatuma…" },
  "demo.success": {
    en: "Request received. We will contact you within 24 hours.",
    sw: "Ombi limepokelewa. Tutawasiliana nawe ndani ya saa 24.",
  },
  "demo.error": {
    en: "Could not send the request. Please try again.",
    sw: "Imeshindwa kutuma ombi. Tafadhali jaribu tena.",
  },
  "ask.ask": { en: "Ask", sw: "Uliza" },
  "ask.answerError": {
    en: "I could not reach ClimateAI. Please try again.",
    sw: "Sikuweza kufikia ClimateAI. Tafadhali jaribu tena.",
  },
  "ask.signInHint": {
    en: "Sign in for advice for your farm.",
    sw: "Ingia kupata ushauri wa shamba lako.",
  },
  "console.summary": { en: "Tenant summary", sw: "Muhtasari wa shirika" },
  "console.farmers": { en: "Farmers", sw: "Wakulima" },
  "console.alerts": { en: "Alerts", sw: "Tahadhari" },
  "console.listings": { en: "Listings", sw: "Matangazo" },
  "console.loans": { en: "Loans", sw: "Mikopo" },
  "console.audit": {
    en: "Recent audit events",
    sw: "Matukio ya hivi karibuni ya ukaguzi",
  },
  "console.exportFarmers": {
    en: "Export farmers CSV",
    sw: "Pakua CSV ya wakulima",
  },
  "console.signInRequired": {
    en: "Sign in with an operator account to view the admin console.",
    sw: "Ingia na akaunti ya msimamizi kuona dashibodi.",
  },
  "console.notAllowed": {
    en: "This account does not have operator access.",
    sw: "Akaunti hii haina ruhusa ya msimamizi.",
  },
  "console.backHome": {
    en: "Back to the Living Land",
    sw: "Rudi Ardhi Hai",
  },
  "auth.demoTitle": { en: "Explore with a demo role", sw: "Gundua kwa jukumu la onyesho" },
  "auth.demoHint": {
    en: "Sandbox accounts. Choosing a role fills the form so you can see what that stakeholder sees.",
    sw: "Akaunti za majaribio. Kuchagua jukumu hujaza fomu ili uone kile mhusika anachokiona.",
  },
  "auth.demoNote": {
    en: "Demo tenant · shared sandbox data. Never enter real personal data here.",
    sw: "Shirika la onyesho · data ya majaribio. Usiweke data halisi ya kibinafsi.",
  },
  "auth.showPassword": { en: "Show password", sw: "Onyesha nenosiri" },
  "auth.hidePassword": { en: "Hide password", sw: "Ficha nenosiri" },
  "auth.forgot": { en: "Forgot password?", sw: "Umesahau nenosiri?" },
  "desk.title": { en: "Your desk", sw: "Dawati lako" },
  "desk.subtitle": {
    en: "The shortest path to the work that matches your role.",
    sw: "Njia fupi kwa kazi inayolingana na jukumu lako.",
  },
  "desk.status": { en: "Capability status", sw: "Hali ya uwezo" },
  "nav.status": { en: "Status", sw: "Hali" },
  "table.swipe": {
    en: "Swipe the table sideways to see every column.",
    sw: "Telezesha jedwali kando kuona safu zote.",
  },
  "status.onThisPage": { en: "On this page", sw: "Kwenye ukurasa huu" },
  "status.summary": { en: "At a glance", sw: "Kwa muhtasari" },
};

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("climateos:lang");
      if (saved === "sw" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      /* ignore */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("climateos:lang", next);
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: string) => DICT[key]?.[lang] ?? DICT[key]?.en ?? key,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  return context;
}
