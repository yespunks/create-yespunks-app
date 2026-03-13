"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getYesPunkMetadata,
  getYesPunkPixels,
  type GridPayload,
} from "@/lib/yespunks-api";
import {
  downloadPngFromSvgDataUrl,
  gridToSvgDataUrl,
  randomInt,
} from "@/lib/yespunks-svg";

const SUPPLY = 10000;
const MAX_ATTEMPTS = 140;

function parseTraits(attributesText: string): string[] {
  if (!attributesText) return [];
  return attributesText
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function YesPunkStage() {
  const [tokenId, setTokenId] = useState<number | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [loadingImg, setLoadingImg] = useState<boolean>(false);
  const [imgError, setImgError] = useState<string>("");
  const [attributesText, setAttributesText] = useState<string>("");
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);

  useEffect(() => {
    setTokenId(randomInt(SUPPLY));
  }, []);

  const currentTraits = useMemo(() => parseTraits(attributesText), [attributesText]);

  async function loadPunk(id: number) {
    const [grid, metadata] = await Promise.all([
      getYesPunkPixels(id),
      getYesPunkMetadata(id),
    ]);

    const url = gridToSvgDataUrl(grid as GridPayload, 28);

    return {
      url,
      attributesText: metadata.attributesText,
    };
  }

  function toggleTrait(trait: string) {
    setSelectedTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  }

  async function regenerate() {
    setLoadingImg(true);
    setImgError("");

    try {
      if (selectedTraits.length === 0) {
        setTokenId(randomInt(SUPPLY));
        return;
      }

      for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
        const nextId = randomInt(SUPPLY);
        const metadata = await getYesPunkMetadata(nextId);
        const traits = parseTraits(metadata.attributesText);

        const matchesAll = selectedTraits.every((trait) => traits.includes(trait));

        if (matchesAll) {
          setTokenId(nextId);
          return;
        }
      }

      setImgError("No punk found with the selected traits.");
      setLoadingImg(false);
    } catch (e: unknown) {
      setImgError(e instanceof Error ? e.message : "Failed to load");
      setLoadingImg(false);
    }
  }

  useEffect(() => {
    if (tokenId === null) return;

    let cancelled = false;

    async function run() {
      setLoadingImg(true);
      setImgError("");

      try {
        const result = await loadPunk(tokenId);

        if (cancelled) return;

        const nextTraits = parseTraits(result.attributesText);

        setImageUrl(result.url);
        setAttributesText(result.attributesText);
        setSelectedTraits((prev) => prev.filter((trait) => nextTraits.includes(trait)));
        setLoadingImg(false);
      } catch (e: unknown) {
        if (cancelled) return;
        setImgError(e instanceof Error ? e.message : "Failed to load");
        setLoadingImg(false);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [tokenId]);

  async function onDownload() {
    if (!imageUrl || tokenId === null) return;
    await downloadPngFromSvgDataUrl(imageUrl, `yespunk-${tokenId}.png`);
  }

  return (
    <section className="mx-auto max-w-[1320px] px-6 py-12 lg:px-4">
      <div className="mb-8 text-center">
        <div className="font-display text-5xl tracking-[0.34em] sm:text-7xl">
          SAY YES
        </div>
        <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-7 text-black/50">
          YesPunks Filter Generator
        </p>
      </div>

      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="flex flex-col">
            <div className="mb-5 flex items-end justify-between border-b border-black/10 pb-4">
              <div>
                <div className="font-display text-[10px] uppercase tracking-[0.28em] text-black/38">
                  Token
                </div>
                <div className="mt-2 font-display text-3xl tracking-[0.12em] text-black/90">
                  {tokenId !== null ? `#${tokenId}` : "—"}
                </div>
              </div>

              <div className="font-display text-[10px] uppercase tracking-[0.24em] text-black/38">
                {loadingImg ? "Loading" : "Ready"}
              </div>
            </div>

            <button
              type="button"
              onClick={regenerate}
              disabled={loadingImg}
              className="block w-full"
              aria-label="Generate a new YesPunk"
              title="Generate a new YesPunk"
            >
              <div className="relative aspect-square w-full border border-black/10 bg-[#f7f7f4]">
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={tokenId !== null ? `YESPUNK #${tokenId}` : "YESPUNK"}
                    draggable={false}
                    className="absolute inset-0 h-full w-full"
                    style={{ imageRendering: "pixelated" }}
                  />
                )}

                {!imageUrl && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="font-display text-[10px] uppercase tracking-[0.22em] text-black/45">
                      Loading
                    </div>
                  </div>
                )}

                {loadingImg && imageUrl && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/38">
                    <div className="border border-black/10 bg-white px-4 py-2 font-display text-[10px] uppercase tracking-[0.22em] text-black/55">
                      Loading
                    </div>
                  </div>
                )}

                {imgError && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/60 px-6">
                    <div className="max-w-[300px] border border-black/10 bg-white px-4 py-3 text-center font-body text-sm leading-6 text-black/60">
                      {imgError}
                    </div>
                  </div>
                )}
              </div>
            </button>
          </div>

          <aside className="flex flex-col">
            <div className="mb-5 flex items-end justify-between border-b border-black/10 pb-4">
              <div>
                <div className="font-display text-[10px] uppercase tracking-[0.28em] text-black/38">
                  Filters
                </div>
                <div className="mt-2 font-display text-3xl tracking-[0.12em] text-black/90">
                  Traits
                </div>
              </div>

              <div className="font-display text-[10px] uppercase tracking-[0.24em] text-black/38">
                {selectedTraits.length > 0 ? `${selectedTraits.length} Selected` : "None"}
              </div>
            </div>

            <div className="flex aspect-square w-full flex-wrap content-start gap-2 overflow-auto border border-black/10 bg-[#fcfcf9] p-4">
              {currentTraits.length > 0 ? (
                currentTraits.map((trait) => {
                  const active = selectedTraits.includes(trait);

                  return (
                    <button
                      key={trait}
                      type="button"
                      onClick={() => toggleTrait(trait)}
                      className={[
                        "min-h-[34px] border px-3 py-2 transition",
                        "inline-flex items-center justify-center text-center",
                        active
                          ? "border-black bg-black text-white"
                          : "border-black/12 bg-white text-black/78 hover:border-black/28",
                      ].join(" ")}
                    >
                      <span className="block font-display text-[9px] uppercase leading-none tracking-[0.08em]">
                        {trait}
                      </span>
                    </button>
                  );
                })
              ) : (
                <div className="flex h-full w-full items-center justify-center font-body text-sm text-black/45">
                  No traits available.
                </div>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={regenerate}
            disabled={loadingImg || tokenId === null}
            className="border border-black bg-black px-5 py-3 font-display text-[10px] uppercase tracking-[0.22em] text-white transition hover:opacity-90 disabled:opacity-40"
            type="button"
          >
            Generate
          </button>

          <button
            onClick={onDownload}
            disabled={!imageUrl || loadingImg || tokenId === null}
            className="border border-black/15 px-5 py-3 font-display text-[10px] uppercase tracking-[0.22em] text-black/80 transition hover:border-black disabled:opacity-40"
            type="button"
          >
            Download
          </button>

          <button
            onClick={() => setSelectedTraits([])}
            disabled={selectedTraits.length === 0}
            className="border border-black/15 px-5 py-3 font-display text-[10px] uppercase tracking-[0.22em] text-black/80 transition hover:border-black disabled:opacity-40"
            type="button"
          >
            Clear
          </button>
        </div>
      </div>
    </section>
  );
}