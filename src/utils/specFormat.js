export const emptySpec = "N/A";

const hasValue = (value) =>
  value !== null && value !== undefined && String(value).trim() !== "";

export const formatCapacityGB = (value) => {
  if (!hasValue(value)) return emptySpec;

  const text = String(value).trim();
  const match = text.match(/^~?\s*(\d+(?:\.\d+)?)\s*(g|gb|gbyte|gbytes)?$/i);
  if (match) {
    return `${match[1]} GB`;
  }

  return text
    .replace(/\b(\d+(?:\.\d+)?)\s*g\b/gi, "$1 GB")
    .replace(/\b(\d+(?:\.\d+)?)\s*gb\b/gi, "$1 GB");
};

export const formatStorage = (primary, fallback) => {
  const value = hasValue(primary) ? primary : fallback;
  return formatCapacityGB(value);
};

export const formatDram = (dramConfig, ramGb, memoryType) => {
  const capacity = hasValue(dramConfig)
    ? formatCapacityGB(dramConfig)
    : hasValue(ramGb)
      ? formatCapacityGB(ramGb)
      : "";
  const type = hasValue(memoryType) ? String(memoryType).trim().toUpperCase() : "";
  return [capacity, type].filter(Boolean).join(" ") || emptySpec;
};

export const formatClock = (value) => {
  if (!hasValue(value)) return emptySpec;

  const text = String(value).trim();
  if (/ghz|mhz/i.test(text)) return text.replace(/\bghz\b/gi, "GHz").replace(/\bmhz\b/gi, "MHz");
  if (/^~?\s*\d+(?:\.\d+)?$/.test(text)) return `${text} GHz`;
  return text;
};

export const formatEthernet = (value) => {
  if (!hasValue(value)) return emptySpec;

  const text = String(value).trim();
  const normalized = text.toLowerCase().replace(/[_\s-]+/g, "");

  if (normalized === "none") return "No Ethernet";
  if (normalized === "10100" || normalized === "10/100" || normalized === "100mbps") {
    return "10/100 Mbps";
  }
  if (normalized === "1g" || normalized === "1gbe" || normalized === "1gigabit") {
    return "1 GbE";
  }
  if (normalized === "dual1g" || normalized === "dual1gbe") return "Dual 1 GbE";
  if (normalized === "2.5g" || normalized === "2.5gbe") return "2.5 GbE";

  return text
    .replace(/\b1g\b/gi, "1 GbE")
    .replace(/\b2\.5g\b/gi, "2.5 GbE")
    .replace(/\bmbps\b/gi, "Mbps")
    .replace(/\bgbe\b/gi, "GbE");
};
