import React, { useMemo, useState } from "react";

const magenta = "#a8077d";

const VENDOR_META = {
  rockchip: { logo: "/images/vendors/rockchip-logo.jpg" },
  allwinner: { logo: "/images/vendors/allwinner-logo.png" },
};

const formatCache = (kb) => {
  if (!kb) return null;
  if (kb >= 1024) return `${(kb / 1024).toFixed(1).replace(/\.0$/, "")} MB`;
  return `${kb} KB`;
};

const chip = (label, value) =>
  value ? (
    <span className="spec-chip">
      <small>{label}</small>
      {value}
    </span>
  ) : null;

const Products = ({ catalog, loading, error }) => {
  const normalized = useMemo(
    () =>
      (catalog || []).map((group) => ({
        ...group,
        _key: (group.vendor || "").toLowerCase(),
      })),
    [catalog]
  );

  const [activeVendor, setActiveVendor] = useState(normalized[0]?._key || null);
  const activeGroup =
    normalized.find((group) => group._key === activeVendor) || normalized[0];
  const processors = activeGroup?.processors || [];
  const [expandedProcessor, setExpandedProcessor] = useState(
    processors[0]?.id || processors[0]?.code || null
  );
  const selectedProcessor =
    processors.find((proc) => (proc.id || proc.code) === expandedProcessor) ||
    processors[0];
  const boards = selectedProcessor?.boards || [];

  if (loading) return <main className="hardware-page">Loading processors...</main>;
  if (error) return <main className="hardware-page error">{error}</main>;
  if (!normalized.length) return <main className="hardware-page">No processors found.</main>;

  return (
    <main className="hardware-page">
      <style>{`
        .hardware-page {
          min-height: 100vh;
          background: #fff;
          color: #141018;
          padding: clamp(2.2rem, 4vw, 4rem) clamp(1.5rem, 4.8vw, 5rem);
          font-family: 'Urbanist', sans-serif;
        }
        .hardware-page h1,
        .hardware-page h2,
        .hardware-page h3 {
          font-family: 'Urbanist', sans-serif;
          margin: 0;
        }
        .hardware-intro {
          margin-bottom: 1.4rem;
        }
        .hardware-intro h1 {
          font-size: clamp(1.6rem, 2.4vw, 2.4rem);
          margin-bottom: .35rem;
        }
        .hardware-intro p {
          margin: 0;
          color: #3b3340;
        }
        .vendor-card,
        .detail-card,
        .boards-card {
          border: 1px solid ${magenta};
          border-radius: 3px;
          background: #fff;
          box-shadow: 0 18px 28px rgba(20, 16, 24, .04);
        }
        .vendor-card {
          display: grid;
          grid-template-columns: 150px 1fr;
          gap: 1.5rem;
          align-items: center;
          padding: 1.4rem 1.6rem;
          margin-bottom: 1.5rem;
        }
        .vendor-logo img {
          width: min(120px, 100%);
          max-height: 54px;
          object-fit: contain;
        }
        .vendor-copy {
          display: grid;
          gap: .9rem;
        }
        .vendor-copy h2 {
          font-size: 1.1rem;
          margin-bottom: .15rem;
        }
        .vendor-copy p {
          margin: 0;
          color: #514954;
          font-size: .9rem;
        }
        .processor-row {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .processor-btn {
          min-width: 78px;
          min-height: 58px;
          border: 1px solid #f4e8f1;
          background: #fbf8fb;
          color: #231d27;
          border-radius: 3px;
          cursor: pointer;
          font-weight: 600;
          transition: .2s ease;
        }
        .processor-btn.active,
        .processor-btn:hover {
          background: ${magenta};
          border-color: ${magenta};
          color: #fff;
          box-shadow: 0 12px 22px rgba(168, 7, 125, .2);
        }
        .section-title {
          margin: clamp(3rem, 5vw, 4.5rem) 0 1rem;
          font-size: 1.2rem;
        }
        .detail-card {
          display: grid;
          grid-template-columns: 120px 1fr;
          gap: 1.5rem;
          padding: 1.6rem;
          align-items: center;
        }
        .processor-image {
          width: 108px;
          aspect-ratio: 1;
          object-fit: cover;
          background: #f7f3f7;
        }
        .processor-meta {
          margin-bottom: .9rem;
        }
        .processor-meta h3 {
          font-size: 1rem;
          margin-bottom: .25rem;
        }
        .processor-meta p {
          margin: 0;
          color: ${magenta};
          font-size: .85rem;
          font-weight: 700;
        }
        .spec-grid {
          display: flex;
          flex-wrap: wrap;
          gap: .8rem;
        }
        .spec-chip {
          min-width: 105px;
          padding: .7rem .85rem;
          background: #fbf8fb;
          border: 1px solid #f0e6ee;
          border-radius: 3px;
          color: #201a24;
          font-size: .82rem;
          line-height: 1.35;
        }
        .spec-chip small {
          display: block;
          color: #5f5662;
          font-size: .68rem;
          margin-bottom: .25rem;
        }
        .boards-card {
          display: flex;
          align-items: center;
          gap: 1.4rem;
          padding: 1.6rem;
          margin-bottom: 2.5rem;
        }
        .board-image {
          width: 140px;
          aspect-ratio: .72;
          object-fit: contain;
          background: #0f0f12;
          padding: .4rem;
        }
        .board-content {
          flex: 1;
        }
        .board-title {
          display: flex;
          align-items: center;
          gap: .6rem;
          margin-bottom: .9rem;
        }
        .board-title h3 {
          font-size: 1rem;
        }
        .board-title span {
          color: #1ca751;
          background: #effaf2;
          border: 1px solid #ccefd5;
          border-radius: 999px;
          padding: .2rem .55rem;
          font-size: .68rem;
        }
        .board-action {
          margin-top: 1rem;
          background: ${magenta};
          color: #fff;
          border: 0;
          padding: .75rem 1rem;
          border-radius: 2px;
          text-transform: uppercase;
          font-weight: 800;
          font-size: .76rem;
          cursor: pointer;
        }
        @media (max-width: 760px) {
          .vendor-card,
          .detail-card,
          .boards-card {
            grid-template-columns: 1fr;
            display: grid;
          }
          .boards-card {
            justify-items: start;
          }
        }
      `}</style>

      <section className="hardware-intro">
        <h1>Hardware</h1>
        <p>Explore our range of high-performance ARM Single Board Computers.</p>
      </section>

      {normalized.map((group) => {
        const vendorKey = group._key;
        const meta = VENDOR_META[vendorKey] || {};
        return (
          <section className="vendor-card" key={vendorKey}>
            <div className="vendor-logo">
              {meta.logo && <img src={meta.logo} alt={group.vendor} />}
            </div>
            <div className="vendor-copy">
              <div>
                <h2>{group.vendor}</h2>
                <p>High-performance processors for embedded applications.</p>
              </div>
              <div className="processor-row">
                {(group.processors || []).map((proc) => {
                  const procKey = proc.id || proc.code;
                  return (
                    <button
                      className={`processor-btn ${
                        procKey === expandedProcessor ? "active" : ""
                      }`}
                      key={procKey}
                      type="button"
                      onClick={() => {
                        setActiveVendor(vendorKey);
                        setExpandedProcessor(procKey);
                      }}
                    >
                      {proc.code || proc.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {selectedProcessor && (
        <>
          <h2 className="section-title">
            Processor Details {activeGroup.vendor} ({selectedProcessor.code})
          </h2>
          <section className="detail-card">
            {selectedProcessor.image && (
              <img
                className="processor-image"
                src={selectedProcessor.image}
                alt={selectedProcessor.name || selectedProcessor.code}
              />
            )}
            <div>
              <div className="processor-meta">
                <h3>{selectedProcessor.name || selectedProcessor.code}</h3>
                <p>{selectedProcessor.cpu_cores || selectedProcessor.cpu_arch}</p>
              </div>
              <div className="spec-grid">
                {chip("Architecture", selectedProcessor.arch_bits && `${selectedProcessor.arch_bits} bit`)}
                {chip("CPU", selectedProcessor.cpu_arch)}
                {chip("Max Clock", selectedProcessor.max_clock)}
                {chip("GPU", selectedProcessor.gpu)}
                {chip("NPU", selectedProcessor.npu_tops)}
                {chip("L1 Cache", formatCache(selectedProcessor.l1_cache_kb))}
                {chip("L2/L3 Cache", formatCache(selectedProcessor.l2_cache_kb))}
                {chip("Max DRAM", selectedProcessor.max_dram_gb && `${selectedProcessor.max_dram_gb} GB`)}
                {chip("HDMI", selectedProcessor.hdmi)}
                {chip("LVDS", selectedProcessor.lvds)}
                {chip("Ethernet", selectedProcessor.ethernet)}
              </div>
            </div>
          </section>

          <h2 className="section-title">Boards</h2>
          {boards.length ? (
            boards.map((board) => (
              <section className="boards-card" key={board.slug || board.id}>
                {board.image && (
                  <img className="board-image" src={board.image} alt={board.name} />
                )}
                <div className="board-content">
                  <div className="board-title">
                    <h3>{board.name}</h3>
                    <span>Available</span>
                  </div>
                  <div className="spec-grid">
                    {chip("DRAM", board.dram_config)}
                    {chip("Storage", board.storage_slots || board.emmc_config)}
                    {chip("Ethernet", board.ethernet)}
                    {chip("Display", board.video_connectors)}
                  </div>
                  <button className="board-action" type="button">
                    View specifications
                  </button>
                </div>
              </section>
            ))
          ) : (
            <section className="boards-card">No boards configured for this processor yet.</section>
          )}
        </>
      )}
    </main>
  );
};

export default Products;
