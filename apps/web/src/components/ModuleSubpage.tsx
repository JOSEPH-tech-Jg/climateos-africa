import { ModuleSubnav } from "@/components/ModuleSubnav";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { LiveTable, type LiveColumn, type LiveField } from "@/components/LiveTable";
import { LiveReport } from "@/components/LiveReport";
import { DataModeNotice } from "@/components/DataModeNotice";

const MODULE_LABELS: Record<string, string> = {
  climatepulse: "ClimatePulse",
  climateshield: "ClimateShield",
  climatefinance: "ClimateFinance",
  climatecarbon: "ClimateCarbon",
  climatemarket: "ClimateMarket",
  climatelivestock: "ClimateLivestock",
  climateinsurance: "ClimateInsurance",
  climatelogistics: "ClimateLogistics",
  climatewater: "ClimateWater",
  climategov: "ClimateGov",
  climatecommunity: "ClimateCommunity",
  climateai: "ClimateAI",
};

export function ModuleSubpage({
  moduleKey,
  title,
  subtitle,
  endpoint,
  columns = [],
  fields = [],
  readOnly = false,
  limit = 50,
  report = false,
  noticeMode = "manual",
  noticeTitle,
  noticeBody,
}: {
  moduleKey: string;
  title: string;
  subtitle?: string;
  endpoint: string;
  columns?: LiveColumn[];
  fields?: LiveField[];
  readOnly?: boolean;
  limit?: number;
  report?: boolean;
  noticeMode?: string;
  noticeTitle: string;
  noticeBody: React.ReactNode;
}) {
  const moduleLabel = MODULE_LABELS[moduleKey] ?? moduleKey.replace(/^climate/i, "");

  return (
    <>
      <PageHeader section={title} />
      <main
        id="main-content"
        className="mx-auto w-full max-w-scene px-4 pb-28 pt-24 sm:px-6 md:pt-28"
      >
        <Breadcrumbs
          items={[
            { label: moduleLabel, href: `/${moduleKey}` },
            { label: title },
          ]}
        />

        <ModuleSubnav moduleKey={moduleKey} />

        <header className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFE2A8]">
            {moduleLabel} · {title}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-white/65">
              {subtitle}
            </p>
          )}
        </header>

        <DataModeNotice mode={noticeMode} title={noticeTitle}>
          {noticeBody}
        </DataModeNotice>

        {report ? (
          <LiveReport title={title} subtitle={subtitle} endpoint={endpoint} />
        ) : (
          <LiveTable
            title={title}
            subtitle={subtitle}
            endpoint={endpoint}
            columns={columns}
            fields={fields}
            readOnly={readOnly}
            limit={limit}
          />
        )}

        <p className="mt-6 text-[11px] leading-relaxed text-white/40">
          Data shown here is limited to your signed-in tenant. Empty tables mean no
          records are stored, not that the underlying risk or opportunity is absent.
        </p>
      </main>
    </>
  );
}
