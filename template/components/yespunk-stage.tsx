"use client";

import { useEffect, useState } from "react";
import { getYesPunkMetadata, getYesPunkPixels, type GridPayload } from "@/lib/yespunks-api";
import {
  downloadPngFromSvgDataUrl,
  gridToSvgDataUrl,
  randomInt,
} from "@/lib/yespunks-svg";

const SUPPLY = 10000;

export default function YesPunkStage() {
  const [tokenId, setTokenId] = useState<number | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [loadingImg, setLoadingImg] = useState<boolean>(false);
  const [imgError, setImgError] = useState<string>("");
  const [attributesText, setAttributesText] = useState<string>("");

  useEffect(() => {
    setTokenId(randomInt(SUPPLY));
  }, []);

  const regenerate = () => setTokenId(randomInt(SUPPLY));

  useEffect(() => {
    if (tokenId === null) return;

    let cancelled = false;

    async function run() {
      setLoadingImg(true);
      setImgError("");

      try {
        const [grid, metadata] = await Promise.all([
          getYesPunkPixels(tokenId),
          getYesPunkMetadata(tokenId),
        ]);

        const url = gridToSvgDataUrl(grid as GridPayload, 28);

        if (cancelled) return;

        setImageUrl(url);
        setAttributesText(metadata.attributesText);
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

  const onDownload = async () => {
    if (!imageUrl || tokenId === null) return;
    await downloadPngFromSvgDataUrl(imageUrl, `yespunk-${tokenId}.png`);
  };

  return (
    <section className="text-center">
      <div className="font-display text-6xl leading-none tracking-[0.18em] sm:text-8xl">
        SAY YES
      </div>

      <p className="mx-auto mt-5 max-w-2xl font-body text-[15px] leading-7">
        Starter template for building with the YesPunks API.
      </p>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={regenerate}
          className="select-none"
          aria-label="Generate a new YesPunk"
          title="Tap to generate a new YesPunk"
          disabled={tokenId === null}
        >
          <div
            className="relative"
            style={{
              width: "min(88vw, 520px)",
              height: "min(88vw, 520px)",
            }}
          >
            {imageUrl && (
              <img
                src={imageUrl}
                alt={tokenId !== null ? `YESPUNK #${tokenId}` : "YESPUNK"}
                draggable={false}
                className="absolute inset-0 block h-full w-full"
                style={{ imageRendering: "pixelated" }}
              />
            )}

            {!imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="font-display text-[11px] uppercase tracking-[0.18em] opacity-70">
                  Loading…
                </div>
              </div>
            )}

            {loadingImg && imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="border-2 border-black bg-white/80 px-3 py-2 font-display text-[11px] uppercase tracking-[0.18em] opacity-70">
                  Loading…
                </div>
              </div>
            )}

            {imgError && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="font-display text-[11px] uppercase tracking-[0.18em] opacity-70">
                  Error
                </div>
              </div>
            )}
          </div>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            className="border-2 border-black bg-white px-3 py-2 font-display text-[11px] uppercase tracking-[0.18em] disabled:opacity-40"
            onClick={onDownload}
            disabled={!imageUrl || loadingImg || tokenId === null}
            type="button"
          >
            Download PNG
          </button>

          <div className="font-display text-[11px] uppercase tracking-[0.18em] opacity-60">
            Tap punk = new
          </div>
        </div>

        <div className="mt-4 max-w-xl font-body text-sm leading-7">
          <div>
            <span className="underline">
              {tokenId !== null ? `YesPunk #${tokenId}` : "YesPunk"}
            </span>
          </div>
          {attributesText && <div className="mt-1">{attributesText}</div>}
        </div>
      </div>
    </section>
  );
}