"use client";

import { TournamentRow } from "@/lib/localtypes";
import {
  DEFAULT_FORMAT,
  DEFAULT_META,
  DEFAULT_NONE,
  END_DATE_FILTER_KEY,
  FORMAT_FILTER_KEY,
  META_FILTER_KEY,
  ONLINE_FILTER_KEY,
  PHASE_FILTER_KEY,
  REGION_FILTER_KEY,
  REGION_OPTIONS,
  START_DATE_FILTER_KEY,
} from "@/lib/util";
import {
  Accordion,
  AccordionControl,
  AccordionItem,
  AccordionPanel,
  Button,
  Group,
  Pill,
  Stack,
  Title,
  Kbd,
} from "@mantine/core";
import { useHotkeys, useOs, useWindowScroll } from "@mantine/hooks";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import DateFilter from "./filters/DateFilter";
import RegionFilter from "./filters/RegionFilter";
import OnlineFilter from "./filters/OnlineFilter";
import PhaseFilter from "./filters/PhaseFilter";
import MetaFilter from "./filters/MetaFilter";

export const ALL_REGION_OPTIONS = [...REGION_OPTIONS, DEFAULT_NONE];
export const ONLINE_OPTIONS = ["Online", "Paper"];
export const PHASE_OPTIONS = ["Swiss", "Cut"];
export const META_OPTIONS = {
  Standard: [
    "26.08",
    "26.05",
    "26.03",
    "25.12",
    "25.10",
    "25.08",
    "25.04",
    "24.12",
  ],
  Startup: ["26.03", "25.04"],
  Eternal: ["26.03"],
};

export default function TournamentFilter({
  tournaments,
}: {
  tournaments: TournamentRow[];
}) {
  const [accordionValue, setAccordionValue] = useState<string | null>(
    "filters",
  );
  const [interacted, setInteracted] = useState(false);
  const [scroll] = useWindowScroll();
  const [sticky, setSticky] = useState(true);
  const toggleSticky = useCallback(
    () => setSticky(sticky ? false : true),
    [setSticky],
  );
  const showHide = useCallback(
    () => setAccordionValue((oldVal) => (oldVal ? null : "filters")),
    [setAccordionValue],
  );
  useHotkeys([
    ["alt+F", toggleSticky],
    ["alt+H", showHide],
  ]);

  useEffect(() => {
    if (scroll.y > 400 && !interacted && accordionValue === "filters") {
      setAccordionValue(null);
    }
  }, [scroll.y]);

  return (
    <Accordion
      defaultValue="filters"
      variant="filled"
      pos={sticky ? "sticky" : "unset"}
      top={0}
      style={{ zIndex: 100 }}
      value={accordionValue}
      onChange={setAccordionValue}
      onClick={() => {
        setInteracted(true);
      }}
    >
      <AccordionItem value="filters">
        <AccordionControl bg="dark.6">
          <AccordionControlContent />
        </AccordionControl>
        <AccordionPanel>
          <AccordionPanelContent
            tournaments={tournaments}
            sticky={sticky}
            toggleSticky={toggleSticky}
            showHide={showHide}
            showing={accordionValue === "filters"}
          />
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

function AccordionControlContent() {
  const searchParams = useSearchParams();

  const startDateParam = searchParams.get(START_DATE_FILTER_KEY);
  const endDateParam = searchParams.get(END_DATE_FILTER_KEY);
  const regionParam = searchParams.get(REGION_FILTER_KEY);
  const onlineParam = searchParams.get(ONLINE_FILTER_KEY);
  const phaseParam = searchParams.get(PHASE_FILTER_KEY);

  const startDateTag = startDateParam ? (
    <Pill>Start date: {startDateParam}</Pill>
  ) : null;
  const endDateTag = endDateParam ? (
    <Pill>End date: {endDateParam}</Pill>
  ) : null;
  const regionTag = regionParam ? (
    <Pill>Region: {regionParam.split(",").join(", ")}</Pill>
  ) : null;
  const onlineTag = onlineParam ? (
    <Pill>Location: {onlineParam.split(",").join(", ")}</Pill>
  ) : null;
  const phaseTag = phaseParam ? (
    <Pill>Phase: {phaseParam.split(",").join(", ")}</Pill>
  ) : null;

  return (
    <Group>
      <Title order={3}>Filters</Title>
      <Group>
        {regionTag}
        {onlineTag}
        {startDateTag}
        {endDateTag}
        {phaseTag}
      </Group>
    </Group>
  );
}

function AccordionPanelContent_raw({
  tournaments,
  sticky,
  toggleSticky,
  showing,
  showHide,
}: {
  tournaments: TournamentRow[];
  sticky: boolean;
  toggleSticky: () => void;
  showing: boolean;
  showHide: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const os = useOs();

  const [startDateSelected, setStartDateSelected] = useState(
    searchParams.get(START_DATE_FILTER_KEY) ?? "",
  );
  const [endDateSelected, setEndDateSelected] = useState(
    searchParams.get(END_DATE_FILTER_KEY) ?? "",
  );
  const initialRegion_raw = searchParams.get(REGION_FILTER_KEY);
  const initialRegion = (initialRegion_raw ?? "")
    .split(",")
    .filter((x) => x.length > 0);

  const [regionsSelected, setRegionsSelected] = useState<string[]>(
    initialRegion.length > 0 ? initialRegion : ALL_REGION_OPTIONS,
  );
  const initialOnline_raw = searchParams.get(ONLINE_FILTER_KEY);
  const initialOnline = (initialOnline_raw ?? "")
    .split(",")
    .filter((x) => x.length > 0);
  const [onlineSelected, setOnlineSelected] = useState(
    initialOnline.length > 0 ? initialOnline : ONLINE_OPTIONS,
  );

  const initialPhase_raw = searchParams.get(PHASE_FILTER_KEY);
  const initialPhase = (initialPhase_raw ?? "")
    .split(",")
    .filter((x) => x.length > 0);
  const [phaseSelected, setPhaseSelected] = useState(
    initialPhase.length > 0 ? initialPhase : PHASE_OPTIONS,
  );

  const intitalFormat_raw = searchParams.get(FORMAT_FILTER_KEY);
  const [cardpoolSelected, setCardpoolSelected] = useState<
    keyof typeof META_OPTIONS
  >((intitalFormat_raw as keyof typeof META_OPTIONS) ?? DEFAULT_FORMAT);

  const initialMeta_raw = searchParams.get(META_FILTER_KEY);
  const [metaSelected, setMetaSelected] = useState(
    initialMeta_raw ?? DEFAULT_META,
  );

  const hasFilters =
    searchParams.has(START_DATE_FILTER_KEY) ||
    searchParams.has(END_DATE_FILTER_KEY) ||
    searchParams.has(REGION_FILTER_KEY) ||
    searchParams.has(ONLINE_FILTER_KEY) ||
    searchParams.has(PHASE_FILTER_KEY) ||
    searchParams.has(META_FILTER_KEY);

  const href = useMemo(
    () =>
      pathname +
      "?" +
      new URLSearchParams({
        ...(startDateSelected && {
          [START_DATE_FILTER_KEY]: startDateSelected,
        }),
        ...(endDateSelected && { [END_DATE_FILTER_KEY]: endDateSelected }),
        ...(regionsSelected.length !== ALL_REGION_OPTIONS.length && {
          [REGION_FILTER_KEY]: regionsSelected.join(","),
        }),
        ...(onlineSelected.length !== ONLINE_OPTIONS.length && {
          [ONLINE_FILTER_KEY]: onlineSelected.join(","),
        }),
        ...(phaseSelected.length !== PHASE_OPTIONS.length && {
          [PHASE_FILTER_KEY]: phaseSelected.join(","),
        }),
        ...(metaSelected !== DEFAULT_META && {
          [META_FILTER_KEY]: metaSelected,
        }),
        ...(cardpoolSelected !== DEFAULT_FORMAT && {
          [FORMAT_FILTER_KEY]: cardpoolSelected,
        }),
      }).toString(),
    [
      startDateSelected,
      endDateSelected,
      regionsSelected,
      onlineSelected,
      phaseSelected,
      metaSelected,
      cardpoolSelected,
    ],
  );

  const tournamentsFiltered = useMemo(
    () =>
      tournaments
        .filter(
          (t) =>
            regionsSelected.length === 0 ||
            regionsSelected.includes(t.region ?? DEFAULT_NONE),
        )
        .filter((t) => t.cardpool === cardpoolSelected)
        .filter(
          (t) =>
            onlineSelected.length === 0 ||
            onlineSelected.includes(t.location ?? "Paper"),
        )
        .filter((t) => t.meta === metaSelected),
    [regionsSelected, onlineSelected, metaSelected, cardpoolSelected],
  );
  return (
    <>
      <Group gap="xl" align="flex-start">
        <Stack>
          <MetaFilter
            meta={metaSelected}
            setMeta={setMetaSelected}
            cardpool={cardpoolSelected}
            setCardpool={setCardpoolSelected}
          />
          <RegionFilter
            regions={regionsSelected}
            setRegions={setRegionsSelected}
          />
          <OnlineFilter online={onlineSelected} setOnline={setOnlineSelected} />
          <PhaseFilter phase={phaseSelected} setPhase={setPhaseSelected} />
        </Stack>
        <DateFilter
          tournaments={tournamentsFiltered}
          startDate={startDateSelected}
          setStartDate={setStartDateSelected}
          endDate={endDateSelected}
          setEndDate={setEndDateSelected}
        />
      </Group>
      <Group
        style={{ justifyContent: "space-between", alignItems: "flex-end" }}
      >
        <Group>
          <Button component={Link} href={href} scroll={false}>
            Apply
          </Button>
          {hasFilters && (
            <Button
              component={Link}
              href={pathname}
              variant="outline"
              scroll={false}
            >
              Clear filters
            </Button>
          )}
        </Group>
        <Stack align="flex-end">
          <Button variant="subtle" color="gray" onClick={toggleSticky}>
            {sticky ? "Unstick from top" : "Stick to top"}
            {os === "macos" || os === "windows" ? (
              <>
                {" ("}
                <Kbd>{os === "macos" ? "⌥" : "Alt"}</Kbd> + <Kbd>F</Kbd> {")"}
              </>
            ) : null}
          </Button>
          <Button variant="subtle" color="gray" onClick={showHide}>
            {!showing ? "Expand" : "Collapse"}
            {os === "macos" || os === "windows" ? (
              <>
                {" ("}
                <Kbd>{os === "macos" ? "⌥" : "Alt"}</Kbd> + <Kbd>H</Kbd> {")"}
              </>
            ) : null}
          </Button>
        </Stack>
      </Group>
    </>
  );
}

const AccordionPanelContent = memo(AccordionPanelContent_raw);
