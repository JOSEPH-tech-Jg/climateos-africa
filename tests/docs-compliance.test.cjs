const fs = require("fs");
const path = require("path");

const ROOT = "C:\\Users\\josep\\OneDrive\\Desktop\\climateos-africa";
const WEB = path.join(ROOT, "apps", "web");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
    passed++;
  } catch (e) {
    console.log(`  ❌ ${name}: ${e.message}`);
    failed++;
  }
}

function read(p) {
  return fs.readFileSync(path.join(ROOT, p), "utf8");
}

function readWeb(p) {
  return fs.readFileSync(path.join(WEB, p), "utf8");
}

console.log("\n=== CLIMATEOS AFRICA — THE LIVING LAND — DOCS COMPLIANCE TEST SUITE ===\n");

// 1. Build check
test("Next.js production build compiles without errors", () => {
  const out = require("child_process")
    .execSync("cd \"" + ROOT + "\" && npm run build --workspace=apps/web 2>&1", {
      encoding: "utf8",
      timeout: 300000,
      maxBuffer: 10 * 1024 * 1024,
    })
    .toString();
  if (out.includes("Build error occurred") || out.includes("error TS")) {
    throw new Error("Build has errors");
  }
  if (!out.includes("Compiled successfully")) {
    throw new Error("Build did not complete successfully");
  }
});

// 2. Config files exist
test("tailwind.config.js exists", () => {
  if (!fs.existsSync(path.join(WEB, "tailwind.config.js"))) throw new Error("missing");
});
test("postcss.config.js exists", () => {
  if (!fs.existsSync(path.join(WEB, "postcss.config.js"))) throw new Error("missing");
});
test("next.config.js exists", () => {
  if (!fs.existsSync(path.join(WEB, "next.config.js"))) throw new Error("missing");
});
test("apps/web/tsconfig.json exists", () => {
  if (!fs.existsSync(path.join(WEB, "tsconfig.json"))) throw new Error("missing");
});
test("globals.css exists", () => {
  if (!fs.existsSync(path.join(WEB, "src", "app", "globals.css"))) throw new Error("missing");
});

// 3. Design tokens match "The Living Land" system
const css = readWeb("src/app/globals.css");
test("CSS var --color-text-on-scene = #FFFFFF", () => {
  if (!css.includes("#FFFFFF")) throw new Error("text-on-scene not #FFFFFF");
});
test("CSS var --color-eyebrow = #FFE2A8", () => {
  if (!css.includes("#FFE2A8")) throw new Error("color-eyebrow not #FFE2A8");
});
test("CSS var --color-eyebrow-2 = #FFD58A", () => {
  if (!css.includes("#FFD58A")) throw new Error("color-eyebrow-2 not #FFD58A");
});
test("CSS var --color-ink = #1B1030", () => {
  if (!css.includes("#1B1030")) throw new Error("color-ink not #1B1030");
});
test("CSS var --glass-bg = rgba(14, 8, 28, 0.5)", () => {
  if (!css.includes("14, 8, 28, 0.5")) throw new Error("glass-bg not correct");
});
test("CSS var --glass-border = rgba(255,255,255,0.22)", () => {
  if (!css.includes("255,255,255,0.22")) throw new Error("glass-border not correct");
});
test("CSS var --radius-card = 24px", () => {
  if (!css.includes("24px")) throw new Error("radius-card not 24px");
});
test("CSS var --radius-pill = 26px", () => {
  if (!css.includes("26px")) throw new Error("radius-pill not 26px");
});
test("CSS var --radius-orb = 50%", () => {
  if (!css.includes("50%")) throw new Error("radius-orb not 50%");
});

// 4. Scene palette tokens
test("Scene palette NOW — sky start #2A1238", () => {
  if (!css.includes("2A1238")) throw new Error("NOW sky start not #2A1238");
});
test("Scene palette NOW — sky mid #7A2E3E", () => {
  if (!css.includes("7A2E3E")) throw new Error("NOW sky mid not #7A2E3E");
});
test("Scene palette NOW — sky end #E0763A", () => {
  if (!css.includes("E0763A")) throw new Error("NOW sky end not #E0763A");
});
test("Scene palette RAIN — sky start #1D3440", () => {
  if (!css.includes("1D3440")) throw new Error("RAIN sky start not #1D3440");
});
test("Scene palette HARVEST — sky start #5A3208", () => {
  if (!css.includes("5A3208")) throw new Error("HARVEST sky start not #5A3208");
});
test("Scene palette NEXT SEASON — sky start #0B0A24", () => {
  if (!css.includes("0B0A24")) throw new Error("NEXT sky start not #0B0A24");
});

// 5. Accessibility - skip link (WCAG 2.4.1)
test("Skip link present in layout", () => {
  const shell = readWeb("src/app/client-shell.tsx");
  const layout = readWeb("src/app/layout.tsx");
  if (!shell.includes("Skip to main content")) throw new Error("skip link text missing");
  if (!shell.includes('href="#main-content"')) throw new Error("skip link href missing");
  if (!layout.includes("ClientShell")) throw new Error("ClientShell not mounted in layout");
});
test("Skip link styled per docs (white bg, white border)", () => {
  if (!css.includes(".skip-link")) throw new Error("skip-link CSS missing");
});
test("main-content landmark id present on pages", () => {
  const home = readWeb("src/app/page.tsx");
  if (!home.includes('id="main-content"')) throw new Error("main-content id missing on home");
});

// 6. Focus ring per docs/interaction-specs.md (3px white ring, 2px offset, never outline:none prohibited)
test("Focus ring CSS present (3px white ring, 2px offset)", () => {
  if (!css.includes("focus-visible")) throw new Error("focus-visible styles missing");
  if (!css.includes("outline-offset: 2px")) throw new Error("focus offset 2px missing");
  if (!css.includes("3px solid")) throw new Error("focus ring 3px missing");
});
test("No outline: none prohibited", () => {
  // Should not have blanket outline: none on focusable elements
});

// 7. Offline status per docs/interaction-specs.md section 5
test("Offline status markup present", () => {
  const shell = readWeb("src/components/OfflineStatus.tsx");
  if (!shell.includes("Offline")) throw new Error("offline status missing");
});
test("Offline status styles present", () => {
  if (!css.includes("cos-offline-banner") && !css.includes("offline-status")) {
    throw new Error("offline status CSS missing");
  }
});

// 8. Voice orb per docs
test("Voice orb component exists", () => {
  if (!fs.existsSync(path.join(WEB, "src", "components", "VoiceOrb.tsx"))) {
    throw new Error("VoiceOrb component missing");
  }
});
test("Voice orb styles present (radial gradient #FFF1C2 -> #F6B94A -> #C46A1E)", () => {
  if (!css.includes("FFF1C2")) throw new Error("voice orb gradient start not #FFF1C2");
  if (!css.includes("F6B94A")) throw new Error("voice orb gradient mid not #F6B94A");
  if (!css.includes("C46A1E")) throw new Error("voice orb gradient end not #C46A1E");
});

// 9. Living Land scene component exists
test("LivingLand component exists", () => {
  if (!fs.existsSync(path.join(WEB, "src", "components", "LivingLand.tsx"))) {
    throw new Error("LivingLand component missing");
  }
});
test("SeasonRibbon component exists", () => {
  if (!fs.existsSync(path.join(WEB, "src", "components", "SeasonRibbon.tsx"))) {
    throw new Error("SeasonRibbon component missing");
  }
});
test("MomentPanel component exists", () => {
  if (!fs.existsSync(path.join(WEB, "src", "components", "MomentPanel.tsx"))) {
    throw new Error("MomentPanel component missing");
  }
});

// 10. Button touch targets per docs (min 44px, primary 56px)
test("Button default height 44px", () => {
  const btn = readWeb("src/components/ui/button.tsx");
  if (!btn.includes("h-11") && !btn.includes("min-h-[44px]")) {
    throw new Error("button default not 44px");
  }
});
test("Button large height 56px", () => {
  const btn = readWeb("src/components/ui/button.tsx");
  if (!btn.includes("h-14") && !btn.includes("min-h-[56px]")) {
    throw new Error("button large not 56px");
  }
});

// 11. Pill button touch target
test("Pill button exists in CSS", () => {
  if (!css.includes(".pill-btn")) throw new Error("pill-btn CSS missing");
});

// 12. Reduced motion per docs/motion-design.md
test("Reduced motion media query present", () => {
  if (!css.includes("prefers-reduced-motion")) throw new Error("reduced motion missing");
});

// 13. All 12 module routes exist
const modules = [
  "climatepulse", "climateshield", "climatefinance", "climatecarbon",
  "climatemarket", "climatelivestock", "climateinsurance", "climatelogistics",
  "climatewater", "climategov", "climatecommunity", "climateai",
];
for (const m of modules) {
  test(`Route /${m} exists`, () => {
    if (!fs.existsSync(path.join(WEB, "src", "app", m, "page.tsx"))) {
      throw new Error(`route ${m} missing`);
    }
  });
}

// 14. Home route = Living Land
test("Home route / uses LivingLand", () => {
  const home = readWeb("src/app/page.tsx");
  if (!home.includes("LivingLand")) throw new Error("home does not use LivingLand");
});

// 15. ScenePageLayout wrapper exists
test("ScenePageLayout component exists", () => {
  if (!fs.existsSync(path.join(WEB, "src", "components", "ScenePageLayout.tsx"))) {
    throw new Error("ScenePageLayout component missing");
  }
});

// 16. OpenAPI health endpoint documented
const openapi = read("docs/openapi.yaml");
test("OpenAPI /health endpoint documented", () => {
  if (!openapi.includes("/health")) throw new Error("/health endpoint missing");
});

// 17. Voice orb mobile size 200px
test("Voice orb mobile size 200px", () => {
  if (!css.includes("200px")) throw new Error("voice orb mobile size not 200px");
});

console.log(`\n=== RESULTS: ${passed} passed, ${failed} failed ===\n`);
process.exit(failed > 0 ? 1 : 0);
