import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

export const DOMAIN_CATALOG_ITEMS: CatalogItem[] = [
  // =========================================================================
  // 5. CHARTS & ANALYTICS (10 — 100% inline SVG for zero-error SnapDOM capture)
  // =========================================================================
  {
    type: 'chart-kpi-row',
    name: 'KPI Stat Row (4-Col)',
    koName: 'KPI 핵심 지표 행',
    category: 'charts',
    description: '폭에 따라 4열→2×2→1열로 자동 적응하는 대시보드 핵심 지표 행',
    tags: ['kpi', 'metrics', 'stats', 'dashboard', '지표', '통계', '요약'],
    defaultSize: { width: 920, height: 124 },
    minSize: { width: 240, height: 96 },
    variants: [
      { id: 'with-spark', label: '스파크라인 포함' },
      { id: 'clean', label: '심플 지표' },
    ],
    defaultVariant: 'with-spark',
    defaultProps: {
      metrics:
        '월 매출(MRR)|₩84.2M|+14.2%;활성 유저|12,480|+8.4%;전환율|4.82%|+0.6%;이탈률|1.18%|-0.3%',
    },
    inspectorFields: [
      { key: 'metrics', label: '지표 (이름|값|증감, 세미콜론 ; 구분)', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
      recommendedAddons: ['overlay-skeleton', 'ux-pin'],
    },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko' ? `KPI 핵심 지표 행 (${n.variant})` : `Responsive KPI Stat Row (${n.variant})`,
  },
  {
    type: 'chart-kpi-card',
    name: 'Single KPI Metric Card',
    koName: '단일 KPI 카드',
    category: 'charts',
    description: '벤토 타일이나 대시보드 상단에 자유 배치하는 단일 핵심 지표 카드',
    tags: ['kpi', 'stat', 'number', 'metric', '단일지표', '통계카드'],
    defaultSize: { width: 240, height: 132 },
    minSize: { width: 160, height: 96 },
    variants: [
      { id: 'positive', label: '상승 추세' },
      { id: 'negative', label: '하락 추세' },
    ],
    defaultVariant: 'positive',
    defaultProps: { title: '오늘 순매출', value: '₩12,450,000', delta: '+18.4%' },
    inspectorFields: [
      { key: 'title', label: '지표명', type: 'text' },
      { key: 'value', label: '수치', type: 'text' },
      { key: 'delta', label: '증감률', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
      recommendedAddons: ['chart-sparkline', 'data-badge'],
    },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `KPI 지표 카드 "${txt(n, 'title', '지표')}: ${txt(n, 'value', '')}"`
        : `KPI Metric Card "${txt(n, 'title', 'Metric')}: ${txt(n, 'value', '')}"`,
  },
  {
    type: 'chart-sparkline',
    name: 'Mini Sparkline',
    koName: '미니 스파크라인',
    category: 'charts',
    description: 'KPI 카드나 테이블 행 안에 붙이는 초소형 추세선 (카드에 부착 가능)',
    tags: ['sparkline', 'trend', 'mini', 'chart', '스파크라인', '추세선'],
    defaultSize: { width: 140, height: 48 },
    minSize: { width: 72, height: 28 },
    variants: [
      { id: 'up', label: '상승 곡선' },
      { id: 'volatile', label: '변동 곡선' },
    ],
    defaultVariant: 'up',
    defaultProps: {},
    composability: { providesTags: ['DECORATOR_BADGE', 'DATA_WIDGET'] },
    rendererFamily: 'charts',
    semanticSummary: (_, l) => (l === 'ko' ? '미니 스파크라인 추세선' : 'Mini trend sparkline'),
  },
  {
    type: 'chart-line',
    name: 'Line Trend Chart',
    koName: '라인 차트',
    category: 'charts',
    description: '시계열 추이 비교용 다중 라인 차트 (기간 필터·로딩/빈상태 적층 가능)',
    tags: ['line', 'chart', 'graph', 'timeseries', '라인차트', '꺾은선', '그래프'],
    defaultSize: { width: 520, height: 280 },
    minSize: { width: 240, height: 170 },
    variants: [
      { id: 'multi', label: '다중 시리즈' },
      { id: 'single', label: '단일 라인' },
    ],
    defaultVariant: 'multi',
    defaultProps: { title: '일별 활성 사용자(DAU) 추이', subtitle: '최근 30일 기준' },
    inspectorFields: [
      { key: 'title', label: '차트 제목', type: 'text' },
      { key: 'subtitle', label: '부제목', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'header',
          label: '차트 상단 필터/액션',
          acceptsTags: ['TOOLBAR_CONTROL', 'INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsStateLayers: true,
      recommendedAddons: [
        'input-date-picker',
        'nav-segmented',
        'overlay-skeleton',
        'overlay-empty-state',
      ],
    },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `라인 차트 "${txt(n, 'title', '추이')}"`
        : `Time-series Line Chart "${txt(n, 'title', 'Trend')}"`,
  },
  {
    type: 'chart-area',
    name: 'Smooth Area Chart',
    koName: '영역(Area) 차트',
    category: 'charts',
    description: '매출·트래픽 누적 흐름을 보여주는 부드러운 그라데이션 영역 차트',
    tags: ['area', 'chart', 'revenue', 'graph', '영역차트', '차트', '매출그래프'],
    defaultSize: { width: 540, height: 280 },
    minSize: { width: 240, height: 170 },
    variants: [
      { id: 'smooth', label: '스무스 영역' },
      { id: 'stacked', label: '누적 영역' },
    ],
    defaultVariant: 'smooth',
    defaultProps: { title: '월간 반복 매출(MRR) 성장', subtitle: '전년 동기 대비 +34%' },
    inspectorFields: [{ key: 'title', label: '차트 제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'header',
          label: '차트 상단 컨트롤',
          acceptsTags: ['TOOLBAR_CONTROL', 'INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsStateLayers: true,
      recommendedAddons: ['nav-segmented', 'overlay-skeleton'],
    },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `영역(Area) 차트 "${txt(n, 'title', '성장')}"`
        : `Smooth Area Chart "${txt(n, 'title', 'Growth')}"`,
  },
  {
    type: 'chart-bar',
    name: 'Bar / Stacked Bar Chart',
    koName: '막대(Bar) 차트',
    category: 'charts',
    description: '카테고리별 비교·채널별 유입 분석용 수직/누적 막대 차트',
    tags: ['bar', 'column', 'chart', 'comparison', '막대차트', '바차트'],
    defaultSize: { width: 460, height: 270 },
    minSize: { width: 220, height: 160 },
    variants: [
      { id: 'grouped', label: '기본 막대' },
      { id: 'stacked', label: '누적 막대' },
    ],
    defaultVariant: 'grouped',
    defaultProps: { title: '채널별 신규 가입자', subtitle: '오가닉 vs 광고' },
    inspectorFields: [{ key: 'title', label: '차트 제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `막대 차트 "${txt(n, 'title', '비교')}" (${n.variant})`
        : `Bar Chart "${txt(n, 'title', 'Comparison')}" (${n.variant})`,
  },
  {
    type: 'chart-donut',
    name: 'Donut / Pie Chart',
    koName: '도넛 / 파이 차트',
    category: 'charts',
    description: '중앙 총합 수치와 범례가 포함된 비중 분석 도넛 차트',
    tags: ['donut', 'pie', 'ratio', 'chart', '도넛차트', '파이차트', '비율'],
    defaultSize: { width: 320, height: 260 },
    minSize: { width: 200, height: 180 },
    variants: [
      { id: 'donut', label: '도넛 (중앙 총계)' },
      { id: 'semi', label: '반원 게이지' },
    ],
    defaultVariant: 'donut',
    defaultProps: { title: '요금제별 매출 비중', centerValue: '₩84M', centerLabel: '총 매출' },
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'centerValue', label: '중앙 수치', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `도넛 차트 "${txt(n, 'title', '비중')}"`
        : `Donut distribution chart "${txt(n, 'title', 'Share')}"`,
  },
  {
    type: 'chart-gauge',
    name: 'Radial Gauge / Progress',
    koName: '목표 달성 게이지',
    category: 'charts',
    description: '목표 달성률·시스템 리소스 사용률 시각화 게이지',
    tags: ['gauge', 'radial', 'progress', 'quota', '게이지', '진행률'],
    defaultSize: { width: 250, height: 210 },
    minSize: { width: 160, height: 140 },
    variants: [
      { id: 'arc', label: '반원 게이지' },
      { id: 'linear', label: '수평 프로그레스' },
    ],
    defaultVariant: 'arc',
    defaultProps: { title: '분기 목표 달성률', percent: 78 },
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'percent', label: '달성률 (%)', type: 'number', min: 0, max: 100 },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'charts',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `목표 게이지 (${String(n.props.percent ?? 78)}%)`
        : `Radial progress gauge (${String(n.props.percent ?? 78)}%)`,
  },
  {
    type: 'chart-heatmap',
    name: 'Activity Heatmap Grid',
    koName: '활동 히트맵 그리드',
    category: 'charts',
    description: 'GitHub 잔디/시간대별 트래픽 밀도를 시각화하는 히트맵',
    tags: ['heatmap', 'contribution', 'matrix', 'density', '히트맵', '잔디'],
    defaultSize: { width: 480, height: 190 },
    minSize: { width: 240, height: 130 },
    variants: [{ id: 'github', label: '주간 기여 히트맵' }],
    defaultVariant: 'github',
    defaultProps: { title: '주간 활성 밀도 히트맵' },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'charts',
    semanticSummary: (_, l) =>
      l === 'ko' ? '활동 밀도 히트맵 그리드' : 'Activity contribution heatmap grid',
  },
  {
    type: 'chart-funnel',
    name: 'Conversion Funnel Chart',
    koName: '전환 퍼널 차트',
    category: 'charts',
    description: '방문→가입→결제 단계별 전환율과 이탈률 표시 퍼널',
    tags: ['funnel', 'conversion', 'analytics', '퍼널', '전환율'],
    defaultSize: { width: 380, height: 250 },
    minSize: { width: 220, height: 160 },
    variants: [{ id: 'horizontal', label: '단계별 막대 퍼널' }],
    defaultVariant: 'horizontal',
    defaultProps: { title: '온보딩 전환 퍼널' },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'charts',
    semanticSummary: (_, l) =>
      l === 'ko' ? '단계별 전환 퍼널 차트' : 'Multi-stage conversion funnel chart',
  },

  // =========================================================================
  // 6. AI & AGENTIC UI (10 — Shape of AI 2025~2026 patterns)
  // =========================================================================
  {
    type: 'ai-prompt-composer',
    name: 'AI Prompt Composer Dock',
    koName: 'AI 프롬프트 입력 독',
    category: 'ai',
    description:
      '파일 첨부·@컨텍스트 멘션·모델 선택·음성 버튼이 결합되는 AI 입력창 (Chat Stream과 합체 가능!)',
    tags: ['ai', 'prompt', 'chat', 'composer', 'input', 'llm', '프롬프트', 'AI입력'],
    defaultSize: { width: 640, height: 132 },
    minSize: { width: 280, height: 96 },
    variants: [
      { id: 'rich', label: '멀티모달 풀 독' },
      { id: 'minimal', label: '미니멀 입력바' },
    ],
    defaultVariant: 'rich',
    defaultProps: {
      placeholder: '무엇을 설계하거나 분석할까요? (@파일, 이미지 첨부 가능)',
      model: 'Gemini 4 Pro',
    },
    inspectorFields: [
      { key: 'placeholder', label: '플레이스홀더', type: 'text' },
      { key: 'model', label: '표시 모델명', type: 'text' },
    ],
    composability: {
      providesTags: ['AI_CONTROL', 'FORM_FIELD', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'actions',
          label: '하단 AI 툴바에 결합',
          acceptsTags: ['AI_CONTROL', 'INLINE_ACTION'],
          maxItems: 3,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['ai-suggestion-chips', 'ai-voice-bar', 'input-file-dropzone'],
    },
    rendererFamily: 'ai',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `AI 멀티모달 프롬프트 컴포저 (모델 선택기: ${txt(n, 'model', 'AI')}, 첨부/전송 포함)`
        : `Multimodal AI prompt composer dock (model selector: ${txt(n, 'model', 'AI')})`,
  },
  {
    type: 'ai-chat-stream',
    name: 'AI Chat Conversation Stream',
    koName: 'AI 대화 스트림',
    category: 'ai',
    description: '유저 메시지·스트리밍 AI 응답·인라인 출처·피드백 버튼이 포함된 채팅 스레드',
    tags: ['ai', 'chat', 'messages', 'conversation', 'llm', '채팅', '대화', '스트림'],
    defaultSize: { width: 580, height: 380 },
    minSize: { width: 280, height: 200 },
    variants: [
      { id: 'assistant', label: '어시스턴트 스레드' },
      { id: 'copilot', label: '사이드 코파일럿' },
    ],
    defaultVariant: 'assistant',
    defaultProps: {
      userMsg: '이번 달 매출 급감 원인을 분석하고 대시보드 레이아웃을 제안해줘.',
      aiMsg: '최근 14일 데이터를 분석한 결과, 모바일 결제 단계에서 이탈률이 6.2% 상승했습니다.',
    },
    inspectorFields: [
      { key: 'userMsg', label: '사용자 메시지', type: 'text' },
      { key: 'aiMsg', label: 'AI 응답 예시', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'thinking',
          label: '사고 과정/툴 카드 삽입',
          acceptsTags: ['AI_CONTROL'],
          maxItems: 2,
          flow: 'col',
        },
        {
          key: 'footer',
          label: '하단 프롬프트 입력 독 결합',
          acceptsTags: ['AI_CONTROL'],
          maxItems: 1,
          flow: 'col',
        },
      ],
      acceptsAttachments: true,
      acceptsStateLayers: true,
      recommendedAddons: [
        'ai-prompt-composer',
        'ai-thinking-accordion',
        'ai-tool-call',
        'ai-artifact-viewer',
      ],
    },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'AI 스트리밍 대화 스레드' : 'Streaming AI chat conversation stream',
  },
  {
    type: 'ai-thinking-accordion',
    name: 'AI Thinking / Reasoning Trace',
    koName: 'AI 사고 과정 아코디언',
    category: 'ai',
    description: '에이전트의 추론 단계와 소요 시간을 투명하게 보여주는 접이식 사고 트레이스',
    tags: ['thinking', 'reasoning', 'chain of thought', 'ai', '사고과정', '추론'],
    defaultSize: { width: 440, height: 112 },
    minSize: { width: 220, height: 60 },
    variants: [
      { id: 'expanded', label: '펼쳐짐' },
      { id: 'collapsed', label: '접힘' },
    ],
    defaultVariant: 'expanded',
    defaultProps: {
      title: '추론 완료 · 3.4초',
      steps: '요구사항 분해 → DB 스키마 조회 → 최적 UI 패턴 매핑',
    },
    composability: { providesTags: ['AI_CONTROL', 'DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko'
        ? '접이식 AI 추론(Thinking) 트레이스'
        : 'Collapsible AI reasoning/thinking accordion',
  },
  {
    type: 'ai-tool-call',
    name: 'Agent Tool Execution Card',
    koName: '에이전트 툴 실행 카드',
    category: 'ai',
    description: '검색·코드 실행·API 호출 상태(성공/실행중/승인대기)를 표시하는 툴 콜 카드',
    tags: ['tool', 'agent', 'function call', 'mcp', '툴콜', '에이전트'],
    defaultSize: { width: 380, height: 92 },
    minSize: { width: 220, height: 64 },
    variants: [
      { id: 'success', label: '완료됨' },
      { id: 'running', label: '실행 중' },
      { id: 'approval', label: '사용자 승인 요청' },
    ],
    defaultVariant: 'success',
    defaultProps: { toolName: 'query_analytics_db', detail: '2026-11 매출 테이블 조회 (142ms)' },
    inspectorFields: [{ key: 'toolName', label: '툴 이름', type: 'text' }],
    composability: { providesTags: ['AI_CONTROL', 'DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'ai',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `에이전트 툴 실행 카드 (${txt(n, 'toolName', 'tool')}, ${n.variant})`
        : `Agent tool call card (${n.variant})`,
  },
  {
    type: 'ai-artifact-viewer',
    name: 'Live Artifact Split Viewer',
    koName: 'AI 아티팩트 프리뷰어',
    category: 'ai',
    description: '코드·문서·UI 프리뷰 전환 탭과 버전 히스토리가 포함된 우측 아티팩트 작업창',
    tags: ['artifact', 'canvas', 'preview', 'claude', 'code', '아티팩트', '프리뷰'],
    defaultSize: { width: 520, height: 420 },
    minSize: { width: 280, height: 220 },
    variants: [
      { id: 'preview', label: '라이브 프리뷰' },
      { id: 'code', label: '코드 뷰' },
    ],
    defaultVariant: 'preview',
    defaultProps: { title: 'Dashboard.tsx · v3', badge: 'Interactive Artifact' },
    inspectorFields: [{ key: 'title', label: '아티팩트 제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '아티팩트 내부 콘텐츠', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'ai',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `AI 라이브 아티팩트 뷰어 ("${txt(n, 'title', 'Artifact')}")`
        : `Live AI Artifact split viewer`,
  },
  {
    type: 'ai-citations',
    name: 'Inline Citations & Source Cards',
    koName: 'AI 출처 / 근거 카드',
    category: 'ai',
    description: '신뢰도를 높이는 인라인 각주 배지와 호버/하단 출처 문서 카드 목록',
    tags: ['citation', 'source', 'grounding', 'rag', '출처', '근거', '인용'],
    defaultSize: { width: 420, height: 110 },
    minSize: { width: 220, height: 76 },
    variants: [{ id: 'cards', label: '출처 카드 스트립' }],
    defaultVariant: 'cards',
    defaultProps: {
      sources: '[1] Q4 매출 리포트.pdf,[2] 사용자 이탈 설문,[3] Stripe Webhook 로그',
    },
    composability: { providesTags: ['AI_CONTROL', 'DATA_WIDGET'], acceptsOverlays: true },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'AI 그라운딩 출처/인용 카드 스트립' : 'AI grounding citations and source cards',
  },
  {
    type: 'ai-suggestion-chips',
    name: 'Prompt Suggestion Chips',
    koName: '추천 프롬프트 칩',
    category: 'ai',
    description: '빈 화면 증후군을 해소하는 후속 질문·빠른 시작 칩 그룹',
    tags: ['suggestions', 'chips', 'prompts', 'quick', '추천질문', '프롬프트칩'],
    defaultSize: { width: 520, height: 52 },
    minSize: { width: 200, height: 36 },
    variants: [{ id: 'wrap', label: '자동 줄바꿈 칩' }],
    defaultVariant: 'wrap',
    defaultProps: { chips: '✨ 요약 리포트 생성,📊 이상치 원인 분석,🎨 모바일 버전 변환' },
    inspectorFields: [{ key: 'chips', label: '칩 목록 (쉼표)', type: 'text' }],
    composability: { providesTags: ['AI_CONTROL', 'TOOLBAR_CONTROL'], acceptsAttachments: false },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'AI 후속 추천 프롬프트 칩' : 'AI quick-start suggestion chips',
  },
  {
    type: 'ai-model-params',
    name: 'Model & Parameter Panel',
    koName: 'AI 모델/파라미터 패널',
    category: 'ai',
    description: '모델 선택·Temperature·Max Tokens·System Prompt 설정 사이드 패널',
    tags: ['model', 'temperature', 'parameters', 'playground', '모델설정', '파라미터'],
    defaultSize: { width: 280, height: 270 },
    minSize: { width: 210, height: 180 },
    variants: [{ id: 'panel', label: '플레이그라운드 패널' }],
    defaultVariant: 'panel',
    defaultProps: { model: 'Claude 4.5 Sonnet', temp: '0.3' },
    composability: { providesTags: ['AI_CONTROL', 'FORM_FIELD'], acceptsAttachments: true },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'AI 모델 및 파라미터 제어 패널' : 'AI model and parameter control panel',
  },
  {
    type: 'ai-voice-bar',
    name: 'Voice / Audio Waveform Bar',
    koName: '음성 파형 컨트롤 바',
    category: 'ai',
    description: '실시간 음성 입력(STT) 및 Live Voice 대화용 오디오 파형 바',
    tags: ['voice', 'audio', 'waveform', 'mic', '음성', '마이크', '파형'],
    defaultSize: { width: 280, height: 56 },
    minSize: { width: 160, height: 42 },
    variants: [
      { id: 'listening', label: '듣는 중' },
      { id: 'speaking', label: '응답 중' },
    ],
    defaultVariant: 'listening',
    defaultProps: { status: '음성 입력 중 · 00:12' },
    composability: { providesTags: ['AI_CONTROL', 'INLINE_ACTION'], acceptsAttachments: true },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko' ? '실시간 음성 파형 인터랙션 바' : 'Live voice audio waveform bar',
  },
  {
    type: 'ai-agent-monitor',
    name: 'Multi-Agent Swarm Monitor',
    koName: '멀티 에이전트 모니터',
    category: 'ai',
    description: '병렬 실행 중인 서브에이전트들의 상태·진행률을 보여주는 오케스트레이션 패널',
    tags: ['swarm', 'agents', 'monitor', 'workflow', '멀티에이전트', '스웜'],
    defaultSize: { width: 340, height: 200 },
    minSize: { width: 220, height: 130 },
    variants: [{ id: 'live', label: '실시간 상태 리스트' }],
    defaultVariant: 'live',
    defaultProps: { title: '활성 에이전트 (3)' },
    composability: { providesTags: ['AI_CONTROL', 'DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'ai',
    semanticSummary: (_, l) =>
      l === 'ko' ? '멀티 에이전트 진행 상태 모니터' : 'Multi-agent execution monitor',
  },

  // =========================================================================
  // 7. MARKETING & LANDING (10)
  // =========================================================================
  {
    type: 'mkt-hero-split',
    name: 'Hero Section (Split / Centered)',
    koName: '히어로 섹션',
    category: 'marketing',
    description: '폭 조절 시 2단 스플릿↔중앙 스택으로 자동 전환되는 랜딩 핵심 히어로',
    tags: ['hero', 'landing', 'banner', 'cta', '히어로', '랜딩', '메인배너'],
    defaultSize: { width: 1120, height: 420 },
    minSize: { width: 340, height: 240 },
    variants: [
      { id: 'split', label: '좌우 스플릿' },
      { id: 'centered', label: '중앙 집중형' },
    ],
    defaultVariant: 'split',
    defaultProps: {
      eyebrow: 'Visual Architecture Studio',
      headline: '시각적으로 설계하면 AI가 정확히 구현합니다',
      subcopy: '블랙박스 자동 생성에서 벗어나 레이아웃·컴포넌트·UX 흐름을 정밀하게 설계하세요.',
      primaryCta: '무료로 시작하기',
      secondaryCta: '데모 보기',
    },
    inspectorFields: [
      { key: 'headline', label: '메인 헤드라인', type: 'text' },
      { key: 'subcopy', label: '서브 카피', type: 'textarea' },
      { key: 'primaryCta', label: '메인 CTA', type: 'text' },
    ],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        {
          key: 'visual',
          label: '우측/하단 비주얼 슬롯에 위젯 넣기',
          acceptsTags: ['DATA_WIDGET', 'ANY_CONTENT'],
          maxItems: 1,
          flow: 'col',
        },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['chart-area', 'frame-browser', 'ux-fold-line'],
    },
    rendererFamily: 'marketing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `랜딩 히어로 섹션 (${n.variant}: "${txt(n, 'headline', '')}")`
        : `Landing Hero Section (${n.variant}: "${txt(n, 'headline', '')}")`,
  },
  {
    type: 'mkt-logo-cloud',
    name: 'Social Proof Logo Cloud',
    koName: '파트너 로고 클라우드',
    category: 'marketing',
    description: '신뢰도를 형성하는 도입 고객사 로고 스트립',
    tags: ['logos', 'social proof', 'trust', 'clients', '로고', '고객사'],
    defaultSize: { width: 960, height: 92 },
    minSize: { width: 300, height: 64 },
    variants: [{ id: 'mono', label: '모노크롬 그리드' }],
    defaultVariant: 'mono',
    defaultProps: { caption: '전 세계 2,400+ 프로덕트 팀이 신뢰합니다' },
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (_, l) =>
      l === 'ko' ? '고객사 로고 클라우드 (소셜 프루프)' : 'Social proof partner logo cloud',
  },
  {
    type: 'mkt-feature-bento',
    name: 'Feature Bento Grid',
    koName: '기능 소개 벤토 그리드',
    category: 'marketing',
    description: '핵심 기능을 비대칭 Bento 타일로 소개하는 현대적 랜딩 섹션',
    tags: ['features', 'bento', 'benefits', 'landing', '기능소개', '벤토'],
    defaultSize: { width: 1020, height: 380 },
    minSize: { width: 320, height: 220 },
    variants: [
      { id: 'asymmetric', label: '비대칭 벤토' },
      { id: '3-col', label: '균등 3열 카드' },
    ],
    defaultVariant: 'asymmetric',
    defaultProps: { heading: '설계에서 구현까지 단 5분' },
    inspectorFields: [{ key: 'heading', label: '섹션 제목', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `기능 소개 벤토 섹션 (${n.variant})`
        : `Feature showcase Bento grid (${n.variant})`,
  },
  {
    type: 'mkt-pricing',
    name: 'Pricing Tiers Table',
    koName: '요금제 가격표',
    category: 'marketing',
    description: '월간/연간 토글과 추천 플랜 강조가 포함된 3단 요금제 섹션 (Play 모드 토글 동작)',
    tags: ['pricing', 'plans', 'billing', 'tiers', '가격표', '요금제'],
    defaultSize: { width: 960, height: 420 },
    minSize: { width: 320, height: 260 },
    variants: [
      { id: '3-tier', label: '3단 요금제' },
      { id: '2-tier', label: '2단 심플' },
    ],
    defaultVariant: '3-tier',
    defaultProps: { heading: '팀 규모에 맞는 투명한 요금제' },
    inspectorFields: [{ key: 'heading', label: '제목', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `요금제 테이블 (${n.variant}, 월/연간 결제 토글 포함)`
        : `Pricing tiers table (${n.variant}, billing toggle)`,
  },
  {
    type: 'mkt-comparison',
    name: 'Feature Comparison Matrix',
    koName: '기능 비교 매트릭스',
    category: 'marketing',
    description: '플랜별·경쟁사별 지원 기능을 O/X로 대조하는 비교표',
    tags: ['comparison', 'matrix', 'table', 'pricing', '비교표', '매트릭스'],
    defaultSize: { width: 820, height: 280 },
    minSize: { width: 320, height: 180 },
    variants: [{ id: 'default', label: '표준 매트릭스' }],
    defaultVariant: 'default',
    defaultProps: { heading: '플랜별 상세 기능 비교' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (_, l) =>
      l === 'ko' ? '플랜 기능 비교 매트릭스 표' : 'Feature comparison matrix',
  },
  {
    type: 'mkt-testimonials',
    name: 'Testimonial Review Grid',
    koName: '고객 후기 그리드',
    category: 'marketing',
    description: '실제 사용자 인용구·아바타·소속이 배치된 리뷰 월',
    tags: ['testimonials', 'reviews', 'quotes', '후기', '리뷰'],
    defaultSize: { width: 960, height: 260 },
    minSize: { width: 300, height: 180 },
    variants: [{ id: '3-col', label: '3열 카드' }],
    defaultVariant: '3-col',
    defaultProps: { heading: '디자이너와 개발자의 실제 후기' },
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (_, l) =>
      l === 'ko' ? '고객 후기(Testimonial) 그리드' : 'Customer testimonial review grid',
  },
  {
    type: 'mkt-stats-banner',
    name: 'Metric Counter Banner',
    koName: '핵심 성과 카운터 배너',
    category: 'marketing',
    description: '압도적 숫자로 제품 성과를 증명하는 3~4열 대형 지표 배너',
    tags: ['stats', 'numbers', 'metrics', 'banner', '성과', '지표배너'],
    defaultSize: { width: 920, height: 132 },
    minSize: { width: 300, height: 96 },
    variants: [{ id: 'default', label: '표준 배너' }],
    defaultVariant: 'default',
    defaultProps: {},
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (_, l) =>
      l === 'ko' ? '대형 성과 지표 카운터 배너' : 'High-impact metric counter banner',
  },
  {
    type: 'mkt-cta-banner',
    name: 'Bottom CTA / Waitlist Box',
    koName: '전환 CTA / 웨이트리스트 배너',
    category: 'marketing',
    description: '이메일 입력 또는 시작 버튼으로 최종 전환을 유도하는 강조 배너',
    tags: ['cta', 'waitlist', 'newsletter', 'conversion', '배너', '뉴스레터'],
    defaultSize: { width: 920, height: 190 },
    minSize: { width: 300, height: 140 },
    variants: [
      { id: 'accent', label: '강조 배경' },
      { id: 'waitlist', label: '이메일 입력형' },
    ],
    defaultVariant: 'accent',
    defaultProps: { title: '지금 바로 무료로 시작해 보세요', cta: '무료 시작' },
    inspectorFields: [{ key: 'title', label: 'CTA 문구', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'marketing',
    semanticSummary: (n, l) =>
      l === 'ko' ? `전환 CTA 배너 ("${txt(n, 'title', '')}")` : `Conversion CTA banner`,
  },
  {
    type: 'mkt-footer',
    name: 'Multi-Column Sitemap Footer',
    koName: '멀티컬럼 푸터',
    category: 'marketing',
    description: '브랜드 소개·사이트맵 3~4열 링크·법적 고지 포함 글로벌 푸터',
    tags: ['footer', 'sitemap', 'links', 'legal', '푸터', '하단'],
    defaultSize: { width: 1120, height: 220 },
    minSize: { width: 320, height: 160 },
    variants: [
      { id: 'sitemap', label: '멀티컬럼 사이트맵' },
      { id: 'minimal', label: '미니멀 단일 행' },
    ],
    defaultVariant: 'sitemap',
    defaultProps: { brand: 'Veloce', copyright: '© 2026 Veloce Inc. All rights reserved.' },
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'marketing',
    semanticSummary: (n, l) =>
      l === 'ko' ? `글로벌 푸터 (${n.variant})` : `Global footer (${n.variant})`,
  },
  {
    type: 'mkt-auth-card',
    name: 'Authentication / Login Card',
    koName: '로그인 / 회원가입 카드',
    category: 'marketing',
    description: '소셜 OAuth 버튼 + 이메일/비밀번호 입력이 완비된 인증 카드',
    tags: ['auth', 'login', 'signup', 'oauth', '로그인', '회원가입', '인증'],
    defaultSize: { width: 380, height: 390 },
    minSize: { width: 280, height: 300 },
    variants: [
      { id: 'login', label: '로그인' },
      { id: 'signup', label: '회원가입' },
    ],
    defaultVariant: 'login',
    defaultProps: { title: '워크스페이스 로그인', cta: '계속하기' },
    inspectorFields: [{ key: 'title', label: '제목', type: 'text' }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        {
          key: 'fields',
          label: '추가 입력 필드 삽입',
          acceptsTags: ['FORM_FIELD'],
          maxItems: 3,
          flow: 'col',
        },
      ],
      acceptsAttachments: true,
    },
    rendererFamily: 'marketing',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `인증 카드 (${n.variant}: 소셜 OAuth + 이메일)`
        : `Authentication card (${n.variant})`,
  },

  // =========================================================================
  // 8. SAAS & PRODUCTIVITY MODULES (9)
  // =========================================================================
  {
    type: 'saas-kanban',
    name: 'Kanban Task Board',
    koName: '칸반 보드',
    category: 'saas',
    description: '할 일·진행 중·완료 컬럼과 우선순위 태그를 갖춘 애자일 보드',
    tags: ['kanban', 'board', 'tasks', 'linear', 'jira', '칸반', '태스크', '보드'],
    defaultSize: { width: 840, height: 380 },
    minSize: { width: 320, height: 220 },
    variants: [{ id: '3-col', label: '3컬럼 보드' }],
    defaultVariant: '3-col',
    defaultProps: { columns: 'Backlog,In Progress,Done' },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'toolbar',
          label: '보드 상단 필터 바',
          acceptsTags: ['TOOLBAR_CONTROL', 'INLINE_INPUT'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsOverlays: true,
      acceptsStateLayers: true,
      recommendedAddons: ['nav-filter-bar', 'overlay-drawer'],
    },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? '드래그 가능 3컬럼 칸반 보드' : 'Interactive 3-column Kanban task board',
  },
  {
    type: 'saas-gantt',
    name: 'Gantt / Roadmap Timeline',
    koName: '간트 / 로드맵 바',
    category: 'saas',
    description: '마일스톤과 일정 막대를 가로축으로 시각화하는 프로젝트 로드맵',
    tags: ['gantt', 'roadmap', 'schedule', 'project', '간트', '로드맵', '일정표'],
    defaultSize: { width: 760, height: 240 },
    minSize: { width: 320, height: 160 },
    variants: [{ id: 'quarterly', label: '분기 로드맵' }],
    defaultVariant: 'quarterly',
    defaultProps: { title: 'Q4 제품 릴리스 로드맵' },
    composability: {
      providesTags: ['DATA_WIDGET'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? '간트/로드맵 타임라인 차트' : 'Project Gantt/Roadmap timeline',
  },
  {
    type: 'saas-rich-editor',
    name: 'Document / Block Editor',
    koName: '문서 / 리치 텍스트 에디터',
    category: 'saas',
    description: '서식 툴바·슬래시 블록·실시간 공동편집자 표시가 포함된 Notion형 에디터',
    tags: ['editor', 'notion', 'document', 'wysiwyg', 'markdown', '에디터', '문서'],
    defaultSize: { width: 640, height: 340 },
    minSize: { width: 300, height: 200 },
    variants: [
      { id: 'notion', label: '노션 블록형' },
      { id: 'toolbar', label: '서식 툴바형' },
    ],
    defaultVariant: 'notion',
    defaultProps: { title: '2026 Q4 프로덕트 기획서' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'saas',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `리치 텍스트/블록 문서 에디터 (${n.variant})`
        : `Rich text / block document editor (${n.variant})`,
  },
  {
    type: 'saas-settings-panel',
    name: 'Settings Form Panel',
    koName: '설정 폼 패널',
    category: 'saas',
    description: '프로필·알림·보안 설정을 깔끔한 섹션 폼으로 구성 (입력 필드를 추가 삽입 가능!)',
    tags: ['settings', 'form', 'preferences', 'account', '설정', '환경설정', '폼'],
    defaultSize: { width: 580, height: 340 },
    minSize: { width: 280, height: 200 },
    variants: [{ id: 'stacked', label: '표준 설정 카드' }],
    defaultVariant: 'stacked',
    defaultProps: {
      title: '워크스페이스 일반 설정',
      subtitle: '팀 이름, 기본 언어 및 알림 규칙을 관리합니다.',
    },
    inspectorFields: [{ key: 'title', label: '설정 제목', type: 'text' }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        {
          key: 'fields',
          label: '설정 필드 추가',
          acceptsTags: ['FORM_FIELD'],
          maxItems: 6,
          flow: 'col',
        },
        {
          key: 'footer',
          label: '하단 저장 버튼',
          acceptsTags: ['INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['input-text', 'input-switch', 'btn-primary'],
    },
    rendererFamily: 'saas',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `설정 폼 패널 "${txt(n, 'title', '설정')}"`
        : `Settings form panel "${txt(n, 'title', 'Settings')}"`,
  },
  {
    type: 'saas-billing-card',
    name: 'Subscription & Usage Card',
    koName: '구독 / 사용량 카드',
    category: 'saas',
    description: '현재 요금제·크레딧 잔여량 게이지·플랜 변경 CTA 카드',
    tags: ['billing', 'subscription', 'usage', 'quota', '결제', '구독', '사용량'],
    defaultSize: { width: 420, height: 196 },
    minSize: { width: 250, height: 140 },
    variants: [{ id: 'default', label: '표준 사용량 카드' }],
    defaultVariant: 'default',
    defaultProps: { plan: 'Pro Workspace', price: '₩49,000 / 월', usage: '74%' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? '구독 플랜 및 사용량 요약 카드' : 'Subscription plan & quota usage card',
  },
  {
    type: 'saas-onboarding-checklist',
    name: 'Onboarding Checklist',
    koName: '온보딩 체크리스트',
    category: 'saas',
    description: '신규 유저 활성화 단계와 완료 진행률 바를 제공하는 인터랙티브 체크리스트',
    tags: ['onboarding', 'checklist', 'getting started', 'activation', '온보딩', '체크리스트'],
    defaultSize: { width: 340, height: 240 },
    minSize: { width: 220, height: 160 },
    variants: [{ id: 'card', label: '진행률 포함 카드' }],
    defaultVariant: 'card',
    defaultProps: { title: '시작하기 체크리스트 (2/4)' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? '온보딩 활성화 체크리스트 카드' : 'User onboarding progress checklist',
  },
  {
    type: 'saas-api-keys',
    name: 'API Key & Token Manager',
    koName: 'API 키 관리 패널',
    category: 'saas',
    description: '마스킹된 API 키 목록·복사·폐기·신규 발급 버튼 포함 개발자 콘솔 모듈',
    tags: ['api', 'key', 'token', 'secret', 'developer', 'API키', '토큰'],
    defaultSize: { width: 540, height: 200 },
    minSize: { width: 280, height: 140 },
    variants: [{ id: 'default', label: '표준 키 목록' }],
    defaultVariant: 'default',
    defaultProps: { title: 'API 액세스 키' },
    composability: {
      providesTags: ['DATA_WIDGET'],
      acceptsOverlays: true,
      recommendedAddons: ['overlay-modal'],
    },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'API 키 발급 및 마스킹 관리 패널' : 'API key & secret manager panel',
  },
  {
    type: 'saas-terminal',
    name: 'Terminal / Console Pane',
    koName: '터미널 / 로그 콘솔',
    category: 'saas',
    description: '실시간 빌드 로그·CLI 출력을 표시하는 모노스페이스 터미널 창',
    tags: ['terminal', 'console', 'logs', 'cli', 'shell', '터미널', '콘솔', '로그'],
    defaultSize: { width: 540, height: 210 },
    minSize: { width: 260, height: 120 },
    variants: [{ id: 'dark', label: '다크 콘솔' }],
    defaultVariant: 'dark',
    defaultProps: { title: 'Terminal — vite build' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'CLI 터미널 / 실시간 로그 콘솔' : 'Terminal / real-time log console pane',
  },
  {
    type: 'saas-notification-center',
    name: 'Notification Feed Panel',
    koName: '알림 센터 패널',
    category: 'saas',
    description: '읽지 않음 필터·모두 읽음 버튼·시간순 알림 목록',
    tags: ['notifications', 'bell', 'inbox', 'alerts', '알림센터', '알림'],
    defaultSize: { width: 340, height: 290 },
    minSize: { width: 240, height: 180 },
    variants: [{ id: 'default', label: '탭 필터 알림' }],
    defaultVariant: 'default',
    defaultProps: { title: '알림 (3)' },
    composability: { providesTags: ['DATA_WIDGET', 'OVERLAY_PANEL'], acceptsStateLayers: true },
    rendererFamily: 'saas',
    semanticSummary: (_, l) =>
      l === 'ko' ? '알림 센터 피드 패널' : 'Notification center feed panel',
  },

  // =========================================================================
  // 9. E-COMMERCE & FINTECH (10)
  // =========================================================================
  {
    type: 'commerce-product-card',
    name: 'Product Item Card',
    koName: '상품 카드',
    category: 'commerce',
    description: '상품 이미지·브랜드·가격·별점·장바구니 담기 버튼이 구성된 커머스 카드',
    tags: ['product', 'shop', 'ecommerce', 'item', '상품', '쇼핑', '커머스'],
    defaultSize: { width: 250, height: 320 },
    minSize: { width: 170, height: 210 },
    variants: [
      { id: 'standard', label: '표준 상품 카드' },
      { id: 'discount', label: '할인율 강조' },
    ],
    defaultVariant: 'discount',
    defaultProps: {
      name: '미니멀 데스크 램프 Pro',
      price: '₩128,000',
      discount: '20%',
      rating: '4.9',
    },
    inspectorFields: [
      { key: 'name', label: '상품명', type: 'text' },
      { key: 'price', label: '가격', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['data-badge', 'commerce-cart-summary'],
    },
    rendererFamily: 'commerce',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `이커머스 상품 카드 "${txt(n, 'name', '상품')}" (${txt(n, 'price', '')})`
        : `Product card "${txt(n, 'name', 'Product')}"`,
  },
  {
    type: 'commerce-product-grid',
    name: 'Product Catalog Grid',
    koName: '상품 그리드 (3~4열)',
    category: 'commerce',
    description: '폭에 따라 4열→2열→1열로 자동 반응하는 상품 목록 그리드',
    tags: ['products', 'catalog', 'grid', 'store', '상품목록', '스토어'],
    defaultSize: { width: 780, height: 360 },
    minSize: { width: 280, height: 220 },
    variants: [{ id: '3-col', label: '3열 그리드' }],
    defaultVariant: '3-col',
    defaultProps: { title: '인기 추천 상품' },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'toolbar',
          label: '정렬/필터 상단 바',
          acceptsTags: ['TOOLBAR_CONTROL', 'INLINE_INPUT'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsStateLayers: true,
      acceptsAttachments: true,
      recommendedAddons: ['commerce-facet-sidebar', 'nav-filter-bar', 'nav-pagination'],
    },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '반응형 상품 카탈로그 그리드' : 'Responsive product catalog grid',
  },
  {
    type: 'commerce-facet-sidebar',
    name: 'Facet Filter Sidebar',
    koName: '상품 필터 사이드바',
    category: 'commerce',
    description: '카테고리·가격 슬라이더·브랜드 체크박스로 구성된 이커머스 좌측 필터',
    tags: ['facet', 'filter', 'sidebar', 'shop', '필터사이드바', '카테고리필터'],
    defaultSize: { width: 240, height: 380 },
    minSize: { width: 180, height: 220 },
    variants: [{ id: 'default', label: '체크박스+가격범위' }],
    defaultVariant: 'default',
    defaultProps: { title: '상세 필터' },
    composability: { providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL'], acceptsAttachments: true },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '이커머스 패싯 필터 사이드바' : 'E-commerce facet filter sidebar',
  },
  {
    type: 'commerce-cart-summary',
    name: 'Shopping Cart & Checkout Summary',
    koName: '장바구니 / 결제 요약 카드',
    category: 'commerce',
    description: '담긴 상품 수량 조절·쿠폰·총 결제 금액·결제하기 CTA',
    tags: ['cart', 'checkout', 'order', 'summary', '장바구니', '결제요약'],
    defaultSize: { width: 340, height: 310 },
    minSize: { width: 240, height: 210 },
    variants: [{ id: 'default', label: '주문 요약' }],
    defaultVariant: 'default',
    defaultProps: { title: '주문 요약', total: '₩164,000' },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '장바구니 및 결제 금액 요약 카드' : 'Shopping cart & order checkout summary',
  },
  {
    type: 'commerce-checkout-payment',
    name: 'Payment Method & Card Form',
    koName: '결제 수단 입력 폼',
    category: 'commerce',
    description: '카드번호·만료일·CVC·간편결제 선택이 구성된 체크아웃 결제 폼',
    tags: ['payment', 'credit card', 'stripe', 'checkout', '결제', '카드입력'],
    defaultSize: { width: 420, height: 290 },
    minSize: { width: 280, height: 210 },
    variants: [{ id: 'card', label: '카드+간편결제' }],
    defaultVariant: 'card',
    defaultProps: { title: '결제 정보 입력' },
    composability: { providesTags: ['FORM_FIELD', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '체크아웃 결제 수단 폼' : 'Checkout payment method form',
  },
  {
    type: 'commerce-review-breakdown',
    name: 'Rating & Review Breakdown',
    koName: '평점 분포 요약',
    category: 'commerce',
    description: '평균 별점과 5점~1점 분포 막대를 보여주는 상품 리뷰 요약',
    tags: ['reviews', 'rating', 'stars', 'breakdown', '평점분포', '리뷰요약'],
    defaultSize: { width: 340, height: 176 },
    minSize: { width: 220, height: 130 },
    variants: [{ id: 'default', label: '별점 막대 분포' }],
    defaultVariant: 'default',
    defaultProps: { score: '4.8', total: '1,284개 리뷰' },
    composability: { providesTags: ['DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '별점 분포 리뷰 요약 위젯' : 'Star rating breakdown widget',
  },
  {
    type: 'fintech-balance-hero',
    name: 'Wallet / Account Balance Hero',
    koName: '자산 / 계좌 잔액 히어로',
    category: 'commerce',
    description: '총 자산·일일 수익률·송금/채우기 빠른 액션이 결합된 토스/핀테크 스타일 잔액 카드',
    tags: ['wallet', 'balance', 'fintech', 'bank', 'toss', '자산', '잔액', '핀테크', '계좌'],
    defaultSize: { width: 358, height: 184 },
    minSize: { width: 250, height: 130 },
    variants: [
      { id: 'toss', label: '클린 핀테크' },
      { id: 'card-dark', label: '다크 월렛' },
    ],
    defaultVariant: 'toss',
    defaultProps: { label: '총 보유 자산', amount: '₩24,850,000', delta: '+₩420,000 (+1.7%)' },
    inspectorFields: [
      { key: 'label', label: '계좌명', type: 'text' },
      { key: 'amount', label: '잔액', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['fintech-transactions', 'overlay-bottom-sheet'],
    },
    rendererFamily: 'commerce',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `핀테크 자산 잔액 히어로 ("${txt(n, 'label', '자산')}: ${txt(n, 'amount', '')}", 송금/충전 CTA 포함)`
        : `Fintech wallet balance hero card`,
  },
  {
    type: 'fintech-credit-card',
    name: 'Virtual Credit / Debit Card',
    koName: '가상 신용/체크카드 비주얼',
    category: 'commerce',
    description: '칩·카드번호·유효기간·브랜드 마크가 표현된 카드 비주얼 컴포넌트',
    tags: ['credit card', 'debit', 'visa', 'fintech', '신용카드', '카드비주얼'],
    defaultSize: { width: 310, height: 188 },
    minSize: { width: 220, height: 136 },
    variants: [
      { id: 'obsidian', label: '옵시디언 블랙' },
      { id: 'accent', label: '브랜드 컬러' },
    ],
    defaultVariant: 'obsidian',
    defaultProps: { holder: 'JIHYUN KIM', number: '•••• •••• •••• 4829', expiry: '09/29' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '가상 신용카드 비주얼 카드' : 'Virtual credit/debit card visual',
  },
  {
    type: 'fintech-ticker',
    name: 'Market / Crypto Ticker Card',
    koName: '시세 티커 카드',
    category: 'commerce',
    description: '종목명·현재가·등락률·미니 스파크라인이 포함된 트레이딩 티커',
    tags: ['stock', 'crypto', 'ticker', 'trading', '주식', '코인', '시세'],
    defaultSize: { width: 280, height: 84 },
    minSize: { width: 190, height: 64 },
    variants: [
      { id: 'up', label: '상승' },
      { id: 'down', label: '하락' },
    ],
    defaultVariant: 'up',
    defaultProps: { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '$142.80', change: '+3.42%' },
    inspectorFields: [
      { key: 'symbol', label: '티커 심볼', type: 'text' },
      { key: 'price', label: '현재가', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'commerce',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `시세 티커 (${txt(n, 'symbol', 'NVDA')} ${txt(n, 'price', '')})`
        : `Market ticker card (${txt(n, 'symbol', 'NVDA')})`,
  },
  {
    type: 'fintech-transactions',
    name: 'Transaction History List',
    koName: '거래 내역 리스트',
    category: 'commerce',
    description: '가맹점 아이콘·카테고리·일시·입출금 금액(tabular-nums) 목록',
    tags: ['transactions', 'ledger', 'history', 'bank', '거래내역', '입출금'],
    defaultSize: { width: 358, height: 248 },
    minSize: { width: 240, height: 150 },
    variants: [{ id: 'default', label: '일별 거래 목록' }],
    defaultVariant: 'default',
    defaultProps: { title: '최근 거래 내역' },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsStateLayers: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-bottom-sheet', 'overlay-empty-state'],
    },
    rendererFamily: 'commerce',
    semanticSummary: (_, l) =>
      l === 'ko' ? '입출금 거래 내역 리스트' : 'Financial transaction history list',
  },
];
