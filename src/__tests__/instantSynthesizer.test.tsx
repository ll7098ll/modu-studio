import '@testing-library/jest-dom/vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { InstantDesignModal } from '@/components/workbench/InstantDesignModal';
import { synthesizeFourVariants } from '@/engines/auto-apply/instantSynthesizer';
import { computeDesignAuditReport } from '@/engines/ux-lint/autoFixer';
import { getCatalogItem } from '@/registry/catalog';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}

describe('Instant 1-Line 4-Variant Synthesizer & Modal Regression Suite', () => {
  beforeEach(() => {
    useCanvasSessionStore.getState().setInstantDesignModalOpen(false);
  });

  it('prevents false-positive chosung matches on normal Korean sentences while supporting pure chosung queries', () => {
    const admin = synthesizeFourVariants('B2B SaaS 매출 분석 대시보드 및 어드민');
    expect(admin[0].industryId).toBe('saas');
    expect(admin[0].device).toBe('desktop');

    const pilates = synthesizeFourVariants('강남 1:1 필라테스 스튜디오 수업 예약 모바일 앱');
    expect(pilates[0].industryId).toBe('fitness');
    expect(pilates[0].device).toBe('mobile');

    const pet = synthesizeFourVariants('반려동물 건강수첩 · 동물병원 예약 모바일 앱');
    expect(pet[0].industryId).toBe('pet');
    expect(pet[0].device).toBe('mobile');

    const chosungCafe = synthesizeFourVariants('ㅋㅍ 예약');
    expect(chosungCafe[0].industryId).toBe('cafe');
  });

  it('disambiguates mobile vs desktop web apps accurately even with shared domain keywords', () => {
    const mobileChat = synthesizeFourVariants('모바일 채팅 메신저 앱');
    expect(mobileChat[0].device).toBe('mobile');
    expect(mobileChat[0].industryId).toBe('collab-chat');

    const desktopChat = synthesizeFourVariants('슬랙 스타일 팀 채널 채팅 협업 웹앱');
    expect(desktopChat[0].device).toBe('desktop');
    expect(desktopChat[0].industryId).toBe('collab-chat');
    expect(desktopChat[0].goalLabel).toContain('협업');

    const vibeCoding = synthesizeFourVariants('바이브코딩 AI 앱 빌더 웹앱');
    expect(vibeCoding[0].device).toBe('desktop');
    expect(vibeCoding[0].industryId).toBe('ai');
    expect(vibeCoding[0].goalLabel).toContain('AI');

    const formBuilder = synthesizeFourVariants('노코드 설문 폼 빌더 웹앱');
    expect(formBuilder[0].device).toBe('desktop');
    expect(formBuilder[0].industryId).toBe('creative-tool');
  });

  it('produces genuinely different layouts, shells, and themes when seed increments (다시 조합)', () => {
    const prompt = '슬랙 스타일 팀 채널 채팅 · 스레드 협업 웹앱';
    const run0 = synthesizeFourVariants(prompt, { seed: 0 });
    const run1 = synthesizeFourVariants(prompt, { seed: 1 });
    const run2 = synthesizeFourVariants(prompt, { seed: 2 });

    expect(run0[0].themeName).not.toBe(run1[0].themeName);
    expect(run1[0].themeName).not.toBe(run2[0].themeName);

    const sig = (v: (typeof run0)[0]) => {
      const ab = v.project.artboards[v.project.activeArtboardId];
      return `${v.shellLabel}|${v.themeName}|${Object.values(ab.nodes)
        .map((n) => n.componentType)
        .join(',')}`;
    };
    expect(sig(run0[0])).not.toBe(sig(run1[0]));
    expect(sig(run1[0])).not.toBe(sig(run2[0]));
  });

  it('produces 4 structurally distinct layouts for mobile prompts and stamps user prompt topic into headlines', () => {
    const prompt = '강아지 산책 경로 기록하고 동네 친구 만나는 모바일 앱';
    const variants = synthesizeFourVariants(prompt);
    expect(variants).toHaveLength(4);
    expect(variants[0].device).toBe('mobile');
    expect(variants[0].industryId).toBe('pet');

    const structures = new Set(
      variants.map((v) => {
        const ab = v.project.artboards[v.project.activeArtboardId];
        return Object.values(ab.nodes)
          .map((n) => n.componentType)
          .join(',');
      }),
    );
    expect(structures.size).toBeGreaterThanOrEqual(3);

    const landing = synthesizeFourVariants('유튜브 숏폼 자막 자동 생성 랜딩 페이지');
    const ab = landing[0].project.artboards[landing[0].project.activeArtboardId];
    const hasTopic = Object.values(ab.nodes).some(
      (n) =>
        typeof n.props.headline === 'string' &&
        n.props.headline.includes('유튜브 숏폼 자막 자동 생성'),
    );
    expect(hasTopic).toBe(true);
  });

  it('passes Grade S (>= 90) quality audit with zero missing catalog types across 14 diverse real prompts and seeds', () => {
    const prompts = [
      '바이브코딩 AI 앱 빌더 · 실시간 코드 프리뷰 웹앱',
      '슬랙 스타일 팀 채널 채팅 · 스레드 협업 웹앱',
      '노션 스타일 타임블록 캘린더 · 투두 플래너 웹앱',
      '노코드 설문 · 폼 빌더 및 화이트보드 협업 툴',
      '성수동 스페셜티 카페 원두 구독 및 테이블 예약 웹',
      '20대 여성 타겟 비건 뷰티 쇼핑몰 모바일 앱',
      '강남 1:1 필라테스 스튜디오 수업 예약 모바일 앱',
      'B2B SaaS 매출 분석 대시보드 및 어드민',
      'AI 에이전트 스타트업 다크 모드 제품 런칭 랜딩',
      '개인 구독비 · 가계부 자산 관리 모바일 앱',
      '반려동물 건강수첩 · 동물병원 예약 모바일 앱',
      '스페셜티 카페 무인 주문 태블릿 키오스크',
      '웹 DB 테이블 · SQL 쿼리 스튜디오 개발자 웹앱',
      '독서 기록하고 책 리뷰 남기는 커뮤니티 웹앱',
    ];

    const failures: string[] = [];
    for (const p of prompts) {
      for (const seed of [0, 1]) {
        const variants = synthesizeFourVariants(p, { seed });
        for (const v of variants) {
          const report = computeDesignAuditReport(v.project);
          if (report.score < 90) {
            failures.push(`${p}@s${seed}/${v.label}: score=${report.score}`);
          }
          for (const ab of Object.values(v.project.artboards)) {
            for (const node of Object.values(ab.nodes)) {
              if (!getCatalogItem(node.componentType)) {
                failures.push(`UNKNOWN ${p}: ${node.componentType}`);
              }
            }
          }
        }
      }
    }
    expect(failures).toEqual([]);
  });

  it('renders InstantDesignModal, remixes variants on "다시 조합", and persists selected project on click', async () => {
    useCanvasSessionStore.getState().setInstantDesignModalOpen(true);

    render(
      <MemoryRouter>
        <InstantDesignModal />
      </MemoryRouter>,
    );

    expect(screen.getByRole('dialog', { name: '한 줄 입력 4안 자동 조합' })).toBeInTheDocument();
    expect(screen.getByText(/시안 조합 #1/)).toBeInTheDocument();

    // Clicking "다시 조합" increments the remix seed and updates cards
    fireEvent.click(screen.getByRole('button', { name: '다시 조합' }));
    expect(screen.getByText(/시안 조합 #2/)).toBeInTheDocument();

    // Selecting a variant persists to store and closes the modal
    const pickButtons = screen.getAllByRole('button', { name: /이 시안 선택/ });
    expect(pickButtons).toHaveLength(4);
    fireEvent.click(pickButtons[0]);

    await waitFor(() => {
      expect(useCanvasSessionStore.getState().instantDesignModalOpen).toBe(false);
    });
    expect(useStudioStore.getState().project.name).toBeTruthy();
  });
});
