import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { getEntryArtboard, getTemplatePreviewProject } from '@/components/preview/templatePreview';
import type { SectionRecipe } from '@/registry/sections/sectionRecipes';
import type {
  ArtboardDocument,
  BrandKitConfig,
  DesignSystemConfig,
  SandboxNode,
} from '@/types/studio';

interface LazyTemplateThumbnailProps {
  templateId: string;
  brandKit?: BrandKitConfig | null;
  aspect?: number;
  fit?: 'width' | 'contain' | 'auto';
  eager?: boolean;
  className?: string;
}

/**
 * IntersectionObserver-gated live template thumbnail so scrolling 160+ templates stays silky 60fps.
 */
export const LazyTemplateThumbnail = memo(function LazyTemplateThumbnail({
  templateId,
  brandKit,
  aspect = 0.68,
  fit,
  eager = false,
  className = '',
}: LazyTemplateThumbnailProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (visible) return;
    const el = hostRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  const preview = useMemo(
    () => (visible ? getTemplatePreviewProject(templateId, brandKit) : null),
    [visible, templateId, brandKit],
  );
  const entry = preview ? getEntryArtboard(preview) : undefined;

  return (
    <div
      ref={hostRef}
      style={{ aspectRatio: `1 / ${aspect}` }}
      className={`relative w-full overflow-hidden bg-[var(--studio-canvas)] ${className}`}
    >
      {preview && entry ? (
        <ArtboardThumbnail
          artboard={entry}
          designSystem={preview.designSystem}
          aspect={aspect}
          fit={fit ?? (entry.preset === 'mobile' ? 'contain' : 'width')}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[var(--studio-surface-subtle)]">
          <div className="h-4 w-16 animate-pulse rounded bg-[var(--studio-elevated)]" />
        </div>
      )}
    </div>
  );
});

interface LazySectionThumbnailProps {
  recipe: SectionRecipe;
  designSystem: DesignSystemConfig;
  artboardWidth: number;
}

/**
 * Renders a crisp scaled live preview of a single SectionRecipe styled with the user's current DesignSystem!
 */
export const LazySectionThumbnail = memo(function LazySectionThumbnail({
  recipe,
  designSystem,
  artboardWidth,
}: LazySectionThumbnailProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '140px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const previewAb = useMemo<ArtboardDocument | null>(() => {
    if (!visible) return null;
    const width = artboardWidth <= 520 ? 390 : 1280;
    const built = recipe.buildNodes(width);
    const nodes: Record<string, SandboxNode> = {};
    const rootNodeIds: string[] = [];
    const minY = built.length > 0 ? Math.min(...built.map((n) => n.bounds.y)) : 0;
    const maxB =
      built.length > 0 ? Math.max(...built.map((n) => n.bounds.y + n.bounds.height)) : 200;

    for (const n of built) {
      n.bounds.y = Math.round(n.bounds.y - minY + 12);
      nodes[n.id] = n;
      rootNodeIds.push(n.id);
    }

    return {
      id: `preview-${recipe.id}`,
      name: recipe.koName,
      route: '/',
      preset: width <= 520 ? 'mobile' : 'desktop',
      width,
      height: Math.max(120, Math.round(maxB - minY + 24)),
      nodes,
      rootNodeIds,
      connectors: [],
      referenceOverlays: [],
    };
  }, [visible, recipe, artboardWidth]);

  return (
    <div
      ref={hostRef}
      style={{ aspectRatio: '16 / 9' }}
      className="relative w-full overflow-hidden bg-[var(--studio-canvas)]"
    >
      {previewAb ? (
        <ArtboardThumbnail
          artboard={previewAb}
          designSystem={designSystem}
          aspect={9 / 16}
          fit={previewAb.preset === 'mobile' ? 'contain' : 'width'}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[var(--studio-surface-subtle)]">
          <div className="h-3 w-14 animate-pulse rounded bg-[var(--studio-elevated)]" />
        </div>
      )}
    </div>
  );
});
