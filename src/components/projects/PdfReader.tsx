"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import type {
  PDFDocumentProxy,
  RenderTask,
} from "pdfjs-dist/types/src/display/api";
import { cn } from "@/lib/utils";

interface PdfReaderProps {
  url: string;
  fileName: string;
  title: string;
  pageCountHint?: number;
  sizeLabel?: string;
  className?: string;
  viewportClassName?: string;
}

const ZOOM_STEPS = [0.75, 0.9, 1, 1.15, 1.35, 1.6] as const;

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoom: number;
  scrollRoot: HTMLElement | null;
  onBecomeVisible: (pageNumber: number) => void;
  onRenderError: () => void;
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
  scrollRoot,
  onBecomeVisible,
  onRenderError,
}: PdfPageCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
  const [aspectRatio, setAspectRatio] = useState<number>(842 / 595); // A4 fallback
  const [renderedKey, setRenderedKey] = useState<string>("");

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || !scrollRoot) return;

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
        }
      },
      { root: scrollRoot, rootMargin: "500px 0px", threshold: 0.01 },
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onBecomeVisible(pageNumber);
        }
      },
      { root: scrollRoot, rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    preloadObserver.observe(el);
    activeObserver.observe(el);

    return () => {
      preloadObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [onBecomeVisible, pageNumber, scrollRoot]);

  const targetWidth = Math.max(220, Math.round(containerWidth * zoom));
  const renderKey = `${pageNumber}-${targetWidth}`;

  useEffect(() => {
    if (!shouldRender || !canvasRef.current || containerWidth <= 0) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    const draw = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const ratio = baseViewport.height / baseViewport.width;
        setAspectRatio(ratio);

        const cssScale = targetWidth / baseViewport.width;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        const context = canvas.getContext("2d");
        if (!context) {
          onRenderError();
          return;
        }

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${targetWidth}px`;
        canvas.style.height = `${Math.floor(targetWidth * ratio)}px`;

        renderTask = page.render({
          canvasContext: context,
          canvas,
          viewport,
        });

        await renderTask.promise;
        if (!cancelled) {
          setRenderedKey(renderKey);
        }
      } catch {
        if (!cancelled) onRenderError();
      }
    };

    void draw();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // Safe cleanup.
        }
      }
    };
  }, [
    containerWidth,
    pageNumber,
    onRenderError,
    pdfDoc,
    renderKey,
    shouldRender,
    targetWidth,
  ]);

  const isCurrentRendered = renderedKey === renderKey;

  return (
    <div
      ref={wrapperRef}
      data-pdf-page={pageNumber}
      className="mx-auto flex flex-col items-center gap-2"
      style={{ width: `${targetWidth}px` }}
    >
      <div
        className="relative w-full overflow-hidden rounded-[3px] bg-white shadow-[0_14px_40px_-14px_rgba(0,0,0,0.88)] ring-1 ring-white/10"
        style={{
          aspectRatio: isCurrentRendered ? undefined : `1 / ${aspectRatio}`,
        }}
      >
        <canvas
          aria-label={"Page " + pageNumber}
          role="img"
          ref={canvasRef}
          className={cn(
            "block w-full transition-opacity duration-200",
            isCurrentRendered ? "opacity-100" : "opacity-0",
          )}
        />
        {!isCurrentRendered && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-[#151923]"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted-text">
              {String(pageNumber).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>

      <span className="font-mono text-xs tabular-nums tracking-[0.14em] text-muted-text">
        {String(pageNumber).padStart(2, "0")}
      </span>
    </div>
  );
}

export function PdfReader({
  url,
  fileName,
  title,
  pageCountHint,
  sizeLabel,
  className,
  viewportClassName,
}: PdfReaderProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollRoot, setScrollRoot] = useState<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(pageCountHint ?? 0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [zoomIndex, setZoomIndex] = useState<number>(2); // 100%
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [errorUrl, setErrorUrl] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const loading = loadedUrl !== url && errorUrl !== url;
  const error = errorUrl === url;

  const setScrollNode = useCallback((node: HTMLDivElement | null) => {
    scrollRef.current = node;
    setScrollRoot(node);
  }, []);

  const zoom = ZOOM_STEPS[zoomIndex];

  // Observe available reading width so pages always fit seamlessly
  useEffect(() => {
    const el = scrollRoot;
    if (!el) return;

    const measure = () => {
      // Account for horizontal padding + thin scrollbar inside the scroll well
      const inner = Math.max(220, el.clientWidth - 48);
      setContainerWidth(Math.min(inner, 760));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [scrollRoot]);

  // Dynamically load pdfjs-dist strictly on the client
  useEffect(() => {
    let active = true;
    let destroyTask: (() => Promise<void>) | null = null;

    const load = async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        if (!active) return;
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const loadingTask = pdfjs.getDocument({ url });
        destroyTask = () => loadingTask.destroy();
        const doc = await loadingTask.promise;

        if (!active) {
          void loadingTask.destroy();
          return;
        }

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setCurrentPage(1);
        setScrollProgress(0);
        setErrorUrl(null);
        setLoadedUrl(url);
      } catch {
        if (active) {
          setErrorUrl(url);
        }
      }
    };

    void load();

    return () => {
      active = false;
      if (destroyTask) {
        void destroyTask();
      }
    };
  }, [url]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(Math.max(0, Math.min(1, el.scrollTop / maxScroll)));
  }, []);

  const handleRenderError = useCallback(() => setErrorUrl(url), [url]);

  const handleBecomeVisible = useCallback((pageNumber: number) => {
    setCurrentPage(pageNumber);
  }, []);

  const jumpToPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(1, Math.min(targetPage, numPages || 1));
      setCurrentPage(clamped);
      const container = scrollRef.current;
      const targetEl = container?.querySelector<HTMLElement>(
        `[data-pdf-page="${clamped}"]`,
      );
      if (container && targetEl) {
        container.scrollTo({
          top: Math.max(0, targetEl.offsetTop - 20),
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        });
      }
    },
    [numPages],
  );

  const canZoomOut = zoomIndex > 0;
  const canZoomIn = zoomIndex < ZOOM_STEPS.length - 1;

  return (
    <div
      className={cn(
        "flex w-full min-h-0 flex-col overflow-hidden bg-[#090C11]",
        className,
      )}
    >
      {/* Custom obsidian/ember reader bar (replaces browser grey monolithic toolbar) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-obsidian/95 px-3.5 py-2.5 backdrop-blur-sm">
        {/* Left: File badge + compact page stepper */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="hidden min-w-0 items-center gap-1.5 sm:inline-flex">
            <FileText
              className="h-3.5 w-3.5 shrink-0 text-ember"
              aria-hidden="true"
            />
            <span className="max-w-[140px] truncate font-mono text-[10.5px] text-bone/85">
              {fileName}
            </span>
          </span>

          {numPages > 0 && !error && (
            <div className="inline-flex items-center rounded-md border border-hairline bg-ash/90">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => jumpToPage(currentPage - 1)}
                aria-label="Previous page"
                className="inline-flex h-10 w-10 items-center justify-center text-ash-text transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="border-x border-hairline px-2 font-mono text-xs tabular-nums text-bone/90">
                {currentPage}
                <span className="text-muted-text"> / {numPages}</span>
              </span>
              <button
                type="button"
                disabled={currentPage >= numPages}
                onClick={() => jumpToPage(currentPage + 1)}
                aria-label="Next page"
                className="inline-flex h-10 w-10 items-center justify-center text-ash-text transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Zoom controls + Open/Download actions */}
        <div className="flex flex-wrap items-center gap-1.5">
          {!error && (
            <div className="inline-flex items-center rounded-md border border-hairline bg-ash/90">
              <button
                type="button"
                disabled={!canZoomOut}
                onClick={() => setZoomIndex((idx) => Math.max(0, idx - 1))}
                aria-label="Zoom out"
                className="inline-flex h-10 w-10 items-center justify-center text-ash-text transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setZoomIndex(2)}
                title="Reset zoom to fit width"
                className="h-10 border-x border-hairline px-2 font-mono text-xs tabular-nums text-ash-text transition-colors hover:text-bone"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                disabled={!canZoomIn}
                onClick={() =>
                  setZoomIndex((idx) =>
                    Math.min(ZOOM_STEPS.length - 1, idx + 1),
                  )
                }
                aria-label="Zoom in"
                className="inline-flex h-10 w-10 items-center justify-center text-ash-text transition-colors hover:text-bone disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>
          )}

          {sizeLabel && (
            <span className="hidden font-mono text-[10px] tabular-nums text-muted-text xl:inline">
              {sizeLabel}
            </span>
          )}

          <a
            href={url}
            download={fileName}
            title="Download PDF"
            aria-label={`Download ${title} PDF`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-ash/90 text-ash-text transition-colors hover:border-hairline-ember hover:text-ember-glow"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            title="Open full PDF in new tab"
            aria-label={`Open ${title} PDF in new tab`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-ash/90 text-ash-text transition-colors hover:border-hairline-ember hover:text-ember-glow"
          >
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Hairline ember reading-progress indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent"
        >
          <div
            className="h-full bg-gradient-to-r from-ember via-ember-glow to-rune-gold transition-[width] duration-150 ease-out"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </div>

      {/* Scrollable obsidian reading well (explicit height so it never expands to fit all pages) */}
      <div
        aria-label={"Read " + title}
        role="region"
        tabIndex={0}
        ref={setScrollNode}
        onScroll={handleScroll}
        className={cn(
          "relative w-full shrink-0 overflow-y-auto overflow-x-auto overscroll-contain bg-[radial-gradient(ellipse_at_top,rgba(24,30,43,0.45),#090C11_62%)] px-4 py-6 sm:px-5",
          viewportClassName ??
            "h-[480px] max-h-[480px] sm:h-[540px] sm:max-h-[540px] lg:h-[600px] lg:max-h-[600px]",
        )}
      >
        {loading && (
          <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-3 text-center">
            <Loader2
              className="h-5 w-5 animate-spin text-ember"
              aria-hidden="true"
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ash-text">
              Opening paper…
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 text-center">
            <p className="max-w-sm text-sm text-ash-text">
              This paper couldn’t load here. Try opening the PDF in a new tab.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-ember px-4 py-2 text-xs font-medium text-obsidian hover:bg-ember-glow"
              >
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                Open PDF
              </a>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-ash px-3.5 py-2 text-xs text-bone hover:border-hairline-ember"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reload
              </button>
            </div>
          </div>
        )}

        {!loading && !error && pdfDoc && (
          <div className="flex flex-col gap-5 pb-4">
            {Array.from({ length: numPages }, (_, index) => (
              <PdfPageCanvas
                key={index + 1}
                pdfDoc={pdfDoc}
                pageNumber={index + 1}
                containerWidth={containerWidth}
                zoom={zoom}
                scrollRoot={scrollRoot}
                onBecomeVisible={handleBecomeVisible}
                onRenderError={handleRenderError}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
