import type { ReactNode } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { getCatalogItem } from '@/registry/catalog';
import type { SandboxNode } from '@/types/studio';
import { ConversionAndDataRenderer } from './ConversionAndDataRenderers';
import { type RendererContext, renderCoreFamily } from './CoreFamilyRenderers';
import { renderDomainFamily } from './DomainFamilyRenderers';
import { EssentialFamilyRenderer } from './EssentialRenderers';
import { renderExperienceFamily } from './ExperienceFamilyRenderers';
import { IndustryFamilyRenderer } from './IndustryFamilyRenderers';
import { LandingSectionRenderer } from './LandingSectionRenderers';
import { LifestyleAndAgentRenderer } from './LifestyleAndAgentRenderers';
import { MobileAppRenderer } from './MobileAppRenderers';
import { ShadcnPrimitiveRenderer } from './ShadcnPrimitiveRenderers';
import { ExpandedFamilyRenderer, renderTypographyFamily } from './TypographyAndExpandedRenderers';
import { WebAppFamilyRenderer } from './WebAppFamilyRenderers';
import { WorkPatternRenderer } from './WorkPatternRenderers';
import { WorkplaceAndCommerceRenderer } from './WorkplaceAndCommerceRenderers';

interface BlockRendererProps {
  node: SandboxNode;
  isPlayMode: boolean;
  renderSlot: (slotKey: string, fallback?: ReactNode) => ReactNode;
  renderChildren: () => ReactNode;
  onPropEdit: (patch: Record<string, unknown>) => void;
}

function InnerBlockSwitch(props: RendererContext) {
  const catalog = getCatalogItem(props.node.componentType);
  if (catalog?.rendererFamily === 'essential') {
    return <EssentialFamilyRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'work') {
    return <WorkPatternRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'mobile') {
    return <MobileAppRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'landing') {
    return <LandingSectionRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'shadcn') {
    return <ShadcnPrimitiveRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'industry') {
    return <IndustryFamilyRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'conversion-data') {
    return <ConversionAndDataRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'workplace-commerce') {
    return <WorkplaceAndCommerceRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'lifestyle-agent') {
    return <LifestyleAndAgentRenderer {...props} />;
  }
  if (catalog?.rendererFamily === 'webapp') {
    return <WebAppFamilyRenderer {...props} />;
  }
  if (props.node.category === 'typography' || catalog?.rendererFamily === 'typography') {
    return <>{renderTypographyFamily(props)}</>;
  }
  if (catalog?.rendererFamily === 'expanded') {
    return <ExpandedFamilyRenderer {...props} />;
  }
  const { category } = props.node;
  if (
    category === 'frames' ||
    category === 'inputs' ||
    category === 'navigation' ||
    category === 'data'
  ) {
    return <>{renderCoreFamily(props)}</>;
  }
  if (
    category === 'charts' ||
    category === 'ai' ||
    category === 'marketing' ||
    category === 'saas' ||
    category === 'commerce'
  ) {
    return <>{renderDomainFamily(props)}</>;
  }
  return <>{renderExperienceFamily(props)}</>;
}

/**
 * Wraps every rendered block in Tailwind v4 `@container` + isolated ErrorBoundary
 * so resizing adapts internals responsively and a broken node can never crash the canvas.
 */
export function BlockRenderer(props: BlockRendererProps) {
  return (
    <ErrorBoundary
      fallbackRender={({ resetErrorBoundary }) => (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 rounded border border-rose-500/60 bg-rose-950/20 p-2 text-center text-[11px] text-rose-500">
          <span>블록 렌더 오류 ({props.node.markId})</span>
          <button
            type="button"
            onClick={resetErrorBoundary}
            className="rounded bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white"
          >
            복구
          </button>
        </div>
      )}
    >
      <div className="@container h-full w-full">
        <InnerBlockSwitch {...props} />
      </div>
    </ErrorBoundary>
  );
}
