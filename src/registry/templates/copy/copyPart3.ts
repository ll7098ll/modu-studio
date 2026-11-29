import type { TemplateCopy } from './types';

export const COPY_PART_3: Record<string, TemplateCopy> = {
  'tpl-tab-smarthome-hub': {
    brand: '온하우스',
    tagline: '집 안의 모든 기기를 한 화면에서',
    eyebrow: 'SMART HOME',
    headline: '집에 오기 전, 이미 따뜻하게',
    subcopy: '조명·냉난방·가전을 방별로 제어하고 이번 달 전력 사용량까지 확인하세요.',
    ctaPrimary: '외출 모드',
    ctaSecondary: '전력 리포트',
    screens: {
      '스마트홈 월패드': {
        title: '우리 집',
        subtitle: '실내 온도와 방별 기기, 오늘의 전력 사용량을 한눈에',
      },
    },
  },
  'tpl-tab-clinic-checkin': {
    brand: '하늘숲치과',
    tagline: '기다림 없이, 터치 한 번으로 접수',
    eyebrow: '셀프 접수',
    headline: '오셨군요, 바로 접수해 드릴게요',
    subcopy: '증상을 간단히 선택하면 대기번호가 발급되고 순서가 되면 알려드려요.',
    ctaPrimary: '접수하기',
    ctaSecondary: '예약 확인',
    screens: {
      '무인 접수': {
        title: '셀프 접수',
        subtitle: '진료 항목과 증상을 고르고 대기번호표를 받으세요',
      },
    },
  },
  'tpl-tab-ipad-notes': {
    brand: 'Leafnote',
    tagline: '생각을 정리하는 가장 가벼운 방법',
    eyebrow: 'FOR IPAD',
    headline: '회의록부터 위키까지 한곳에',
    subcopy: '문서를 나란히 열어 두고 쓰고, 팀의 지식을 위키로 차곡차곡 쌓으세요.',
    ctaPrimary: '새 문서',
    ctaSecondary: '공유하기',
    screens: {
      'iPad 워크스페이스': {
        title: '내 워크스페이스',
        subtitle: '사이드바에서 문서를 고르고 바로 이어서 작성하세요',
      },
    },
  },
  'tpl-tab-retail-pos': {
    brand: 'Mono Atelier',
    tagline: '매장 계산을 빠르고 깔끔하게',
    eyebrow: 'COUNTER',
    headline: '손님을 기다리게 하지 않는 계산대',
    subcopy: '상품을 탭해 담고 바로 결제하세요. 오늘 매출은 실시간으로 집계됩니다.',
    ctaPrimary: '결제하기',
    ctaSecondary: '주문 보류',
    screens: {
      '카운터 POS': {
        title: '판매',
        subtitle: '상품을 담고 결제하며 오늘의 매출 현황을 확인하세요',
      },
    },
  },
  'tpl-flow-saas-onboarding': {
    brand: 'Metricly',
    tagline: '매출 지표를 자동으로 모아 보여주는 대시보드',
    eyebrow: 'NEW · 2026',
    headline: '흩어진 매출 데이터를 한 화면에',
    subcopy: '결제·CRM·광고 데이터를 연결하면 5분 만에 팀 전용 대시보드가 완성됩니다.',
    ctaPrimary: '무료로 시작',
    ctaSecondary: '데모 보기',
    screens: {
      '1. 제품 랜딩': {
        title: 'Metricly',
        subtitle: '주요 기능과 팀 규모에 맞는 요금을 확인하세요',
      },
      '2. 소셜 가입': {
        title: '계정 만들기',
        subtitle: '구글 계정으로 가입하고 2단계 인증을 설정하세요',
      },
      '3. 초기 온보딩': {
        title: '시작하기',
        subtitle: '체크리스트를 따라 데이터 소스를 연결해 보세요',
      },
      '4. 매출 대시보드': {
        title: '매출 대시보드',
        subtitle: '코호트별 리텐션과 월별 매출 흐름을 살펴보세요',
      },
    },
  },
  'tpl-flow-shop-web-full': {
    brand: 'LOWFIELD',
    tagline: '오래 입는 기본, 매일 입는 옷',
    eyebrow: 'FW 2026',
    headline: '이번 계절, 손이 가장 먼저 가는 옷',
    subcopy: '좋은 원단과 단정한 실루엣으로 만든 데일리웨어를 만나보세요.',
    ctaPrimary: '쇼핑하기',
    ctaSecondary: '신상품 보기',
    screens: {
      '1. 스토어 카탈로그': {
        title: '전체 상품',
        subtitle: '카테고리와 사이즈로 필터링하고 소재를 비교하세요',
      },
      '2. 상품 옵션 상세': {
        title: '상품 상세',
        subtitle: '컬러와 사이즈를 고르고 실구매 후기를 확인하세요',
      },
      '3. 주문 · 결제': {
        title: '주문서 작성',
        subtitle: '배송지와 결제 수단을 입력하고 주문을 완료하세요',
      },
      '4. 주문 완료 영수증': {
        title: '주문 완료',
        subtitle: '주문 내역을 확인하고 친구 초대 혜택도 받아 가세요',
      },
    },
  },
  'tpl-flow-pet-booking-mob': {
    brand: '포포케어',
    tagline: '우리 아이 건강, 수첩 하나로 챙겨요',
    eyebrow: '펫 건강수첩',
    headline: '접종부터 미용까지 한 번에 챙겨요',
    subcopy: '건강 기록을 확인하고 가까운 동물병원과 미용샵을 바로 예약하세요.',
    ctaPrimary: '예약하기',
    ctaSecondary: '건강수첩',
    screens: {
      '1. 펫 홈': { title: '우리 아이', subtitle: '다가오는 접종 일정과 건강 기록을 확인하세요' },
      '2. 시간 예약': {
        title: '예약하기',
        subtitle: '원하는 날짜와 시간을 골라 진료·미용을 예약하세요',
      },
      '3. 예약 확정': {
        title: '예약 완료',
        subtitle: '예약 정보와 방문 전 준비 사항을 안내해 드려요',
      },
    },
  },
  'tpl-flow-fintech-send-mob': {
    brand: '모아페이',
    tagline: '내 돈의 흐름을 가장 쉽게',
    eyebrow: '수수료 0원',
    headline: '모임 정산, 이제 10초면 끝',
    subcopy: '잔액과 지출을 한눈에 보고 더치페이 금액도 자동으로 나눠 보내세요.',
    ctaPrimary: '송금하기',
    ctaSecondary: '정산 요청',
    screens: {
      '1. 자산 홈': {
        title: '내 자산',
        subtitle: '계좌 잔액과 최근 거래 내역을 한눈에 확인하세요',
      },
      '2. 예산 · 더치페이': {
        title: '예산 · 정산',
        subtitle: '이번 달 예산을 점검하고 모임 비용을 나눠 보세요',
      },
      '3. 정산 완료': {
        title: '송금 완료',
        subtitle: '보낸 금액과 받는 분 정보를 영수증으로 확인하세요',
      },
    },
  },
  'tpl-flow-habit-app-mob': {
    brand: 'Ritmo',
    tagline: '작은 습관이 쌓여 내가 됩니다',
    eyebrow: 'DAILY HABIT',
    headline: '하루 5분, 나를 바꾸는 루틴',
    subcopy: '오늘의 습관을 체크하고 친구들과 함께 연속 달성 기록을 이어가세요.',
    ctaPrimary: '시작하기',
    ctaSecondary: '둘러보기',
    screens: {
      '1. 앱 온보딩': {
        title: 'Ritmo 시작하기',
        subtitle: '넘겨 보며 나에게 맞는 루틴 만들기를 알아보세요',
      },
      '2. 오늘의 루틴': {
        title: '오늘의 루틴',
        subtitle: '물 마시기, 스트레칭 등 오늘 할 습관을 체크하세요',
      },
      '3. 챌린지 통계': {
        title: '나의 기록',
        subtitle: '연속 달성일과 월간 달성률, 친구 순위를 확인하세요',
      },
    },
  },
  'tpl-flow-wedding-mob': {
    brand: '민준 & 서연',
    tagline: '저희 두 사람, 결혼합니다',
    eyebrow: '2027. 05. 15 SAT',
    headline: '봄날, 저희 결혼식에 초대합니다',
    subcopy: '서로의 가장 좋은 친구가 되어 같은 길을 걸어가려 합니다.',
    ctaPrimary: '참석 회신',
    ctaSecondary: '오시는 길',
    screens: {
      '1. 초대장 커버': {
        title: '초대합니다',
        subtitle: '5월 15일 토요일 낮 12시, 더채플 그랜드홀',
      },
      '2. 웨딩 갤러리': {
        title: '우리의 순간',
        subtitle: '두 사람이 함께한 시간을 사진으로 담았어요',
      },
      '3. 참석 · 오시는 길': {
        title: '참석 · 오시는 길',
        subtitle: '참석 여부를 알려주시고 약도를 확인해 주세요',
      },
    },
  },
  'tpl-flow-ev-charge-mob': {
    brand: 'VoltGo',
    tagline: '가까운 충전소를 찾고, 바로 충전',
    eyebrow: 'EV CHARGING',
    headline: '빈 충전기, 가장 먼저 찾아드려요',
    subcopy: '실시간 충전기 현황을 확인하고 앱 하나로 충전부터 결제까지 끝내세요.',
    ctaPrimary: '충전 시작',
    ctaSecondary: '주변 찾기',
    screens: {
      '1. 충전소 찾기': {
        title: '주변 충전소',
        subtitle: '지도에서 사용 가능한 급속·완속 충전기를 찾으세요',
      },
      '2. 충전 진행': {
        title: '충전 중',
        subtitle: '배터리 잔량과 남은 시간을 실시간으로 확인하세요',
      },
      '3. 충전 영수증': {
        title: '충전 완료',
        subtitle: '충전량과 결제 금액을 영수증으로 확인하세요',
      },
    },
  },
  'tpl-flow-ticket-booking': {
    brand: 'Encore Live',
    tagline: '좋아하는 무대, 가장 좋은 자리에서',
    eyebrow: 'TICKET OPEN',
    headline: '올해 가장 뜨거운 무대, 지금 예매',
    subcopy: '실시간 좌석 현황을 보고 원하는 자리를 골라 바로 전자티켓을 받으세요.',
    ctaPrimary: '예매하기',
    ctaSecondary: '공연 정보',
    screens: {
      '1. 공연 메인': {
        title: '공연 정보',
        subtitle: '티켓 오픈까지 남은 시간과 라인업을 확인하세요',
      },
      '2. 좌석 선택': {
        title: '좌석 선택',
        subtitle: '구역별 잔여 좌석을 보고 원하는 자리를 고르세요',
      },
      '3. 결제 진행': {
        title: '결제하기',
        subtitle: '예매 내역을 확인하고 결제 수단을 선택하세요',
      },
      '4. QR 전자티켓': {
        title: '모바일 티켓',
        subtitle: '입장 시 QR 코드를 보여주시면 바로 입장할 수 있어요',
      },
    },
  },
  'tpl-flow-hr-leave-approval': {
    brand: 'Crewly HR',
    tagline: '근태부터 결재까지, 사내 업무를 한곳에',
    eyebrow: 'PEOPLE OPS',
    headline: '휴가 신청, 결재까지 한 번에',
    subcopy: '근태와 연차, 팀 목표와 조직도를 하나의 사내 포털에서 관리하세요.',
    ctaPrimary: '휴가 신청',
    ctaSecondary: '결재함',
    screens: {
      '1. HR 홈': { title: '홈', subtitle: '오늘의 근태와 남은 연차, 결재 대기 건을 확인하세요' },
      '2. 팀 OKR · 회의': {
        title: '팀 목표 · 회의',
        subtitle: '분기 OKR 진척도와 이번 주 회의 일정을 살펴보세요',
      },
      '3. 조직도 · 채용': {
        title: '조직도 · 채용',
        subtitle: '팀 구성을 확인하고 진행 중인 채용 후보자를 보세요',
      },
    },
  },
  'tpl-flow-ai-agent-ops': {
    brand: 'Agentry',
    tagline: 'AI 에이전트를 안전하게 운영하는 콘솔',
    eyebrow: 'AI OPS',
    headline: '사람이 승인하는 안전한 AI 자동화',
    subcopy: '워크플로우를 설계하고, 중요한 단계는 승인 후 실행하며 비용까지 추적하세요.',
    ctaPrimary: '새 에이전트',
    ctaSecondary: '실행 기록',
    screens: {
      '1. 워크플로우 빌더': {
        title: '워크플로우',
        subtitle: '노드를 연결하고 사람의 승인이 필요한 단계를 지정하세요',
      },
      '2. 모델 A/B 평가': {
        title: '모델 비교 평가',
        subtitle: '같은 질문에 대한 두 모델의 답변 품질을 비교하세요',
      },
      '3. RAG · 토큰 비용': {
        title: '사용량 · 비용',
        subtitle: '검색 품질과 모델별 토큰 사용량, 비용을 확인하세요',
      },
    },
  },
  'tpl-flow-legal-consult': {
    brand: '법무법인 율현',
    tagline: '복잡한 문제일수록, 가까운 전문가',
    eyebrow: '첫 상담 30분 무료',
    headline: '내 사건, 지금 어디까지 왔을까',
    subcopy: '분야별 전문 변호사와 상담을 예약하고 사건 진행 상황을 언제든 확인하세요.',
    ctaPrimary: '상담 예약',
    ctaSecondary: '사건 조회',
    screens: {
      '1. 법무법인 홈': {
        title: '법무법인 율현',
        subtitle: '업무 분야와 전문가 소개를 확인하세요',
      },
      '2. 상담 예약': {
        title: '상담 예약',
        subtitle: '원하는 날짜와 시간을 고르고 상담 내용을 남겨 주세요',
      },
      '3. 사건 · 청구 조회': {
        title: '내 사건',
        subtitle: '사건 진행 단계와 청구서 내역을 확인하세요',
      },
    },
  },
  'tpl-flow-kiosk-order-tab': {
    brand: '모퉁이커피',
    tagline: '갓 내린 커피를 가장 빠르게',
    eyebrow: '셀프 주문',
    headline: '화면을 눌러 주문을 시작하세요',
    subcopy: '오늘의 원두로 내린 커피와 매일 아침 구운 빵을 준비했어요.',
    ctaPrimary: '주문하기',
    ctaSecondary: '포장 주문',
    screens: {
      '1. 주문 시작': {
        title: '어서 오세요',
        subtitle: '매장에서 드실지 포장하실지 선택해 주세요',
      },
      '2. 메뉴 선택': { title: '메뉴 선택', subtitle: '메뉴를 담고 옵션을 고른 뒤 결제해 주세요' },
      '3. 주문 번호표': { title: '주문 완료', subtitle: '번호가 호출되면 픽업대에서 받아 가세요' },
    },
  },
  'tpl-flow-responsive-saas': {
    brand: 'Taskwave',
    tagline: '팀의 일이 물 흐르듯 흘러가도록',
    eyebrow: 'TEAM PRODUCTIVITY',
    headline: '회의는 줄이고, 진행은 빠르게',
    subcopy: '할 일과 일정, 진행 상황을 하나로 모아 팀 전체가 같은 속도로 움직여요.',
    ctaPrimary: '무료로 시작',
    ctaSecondary: '요금 안내',
    screens: {
      '데스크톱 홈 (1280px)': {
        title: 'Taskwave',
        subtitle: '핵심 기능과 팀 규모별 요금제를 확인하세요',
      },
      '모바일 홈 (390px)': {
        title: 'Taskwave',
        subtitle: '이동 중에도 팀의 진행 상황을 확인하세요',
      },
    },
  },
  'tpl-flow-responsive-shop': {
    brand: '하루리넨',
    tagline: '매일 닿는 것일수록 좋은 소재로',
    eyebrow: 'LINEN LIFE',
    headline: '피부에 닿는 하루를 바꾸는 리넨',
    subcopy: '천연 리넨으로 만든 침구와 홈웨어로 집에서의 시간을 더 편안하게.',
    ctaPrimary: '쇼핑하기',
    ctaSecondary: '베스트 보기',
    screens: {
      '웹 스토어 (1280px)': {
        title: '전체 상품',
        subtitle: '침구와 홈웨어를 둘러보고 구매 후기를 확인하세요',
      },
      '모바일 스토어 (390px)': {
        title: '상품 상세',
        subtitle: '컬러와 사이즈를 고르고 바로 장바구니에 담으세요',
      },
    },
  },
  'tpl-flow-docs-support': {
    brand: 'Pinewave API',
    tagline: '개발자가 사랑하는 결제 API',
    eyebrow: 'DEVELOPERS',
    headline: '첫 API 호출까지 단 5분',
    subcopy: '친절한 문서와 바로 실행해 보는 플레이그라운드로 빠르게 연동하세요.',
    ctaPrimary: 'API 키 발급',
    ctaSecondary: '문서 보기',
    screens: {
      '1. API 공식 문서': {
        title: 'API 레퍼런스',
        subtitle: '엔드포인트별 파라미터와 예제 코드를 확인하세요',
      },
      '2. API 플레이그라운드': {
        title: '플레이그라운드',
        subtitle: '요청을 직접 보내고 응답과 스키마를 확인하세요',
      },
      '3. SLA 가동률 상태': {
        title: '서비스 상태',
        subtitle: '최근 90일 가동률과 배포·장애 이력을 확인하세요',
      },
    },
  },
  'tpl-app-vibe-coding-ide': {
    brand: 'SparkBuild',
    tagline: '말하면 만들어지는 앱 빌더',
    eyebrow: 'AI APP BUILDER',
    headline: '아이디어를 말하면 앱이 됩니다',
    subcopy: '원하는 기능을 설명하면 AI가 코드를 쓰고 바로 실행되는 화면을 보여줘요.',
    ctaPrimary: '새 프로젝트',
    ctaSecondary: '배포하기',
    screens: {
      'AI 앱 빌더': {
        title: '할 일 관리 앱',
        subtitle: 'AI와 대화하며 코드와 실시간 미리보기를 확인하세요',
      },
    },
  },
  'tpl-app-ai-notebook-research': {
    brand: 'CiteNote AI',
    tagline: '내 자료에 근거해 답하는 AI 리서처',
    eyebrow: 'AI RESEARCH',
    headline: '자료 속 답을 출처와 함께',
    subcopy: 'PDF와 웹 문서를 올리면 AI가 근거를 인용해 답하고 핵심을 요약해 줘요.',
    ctaPrimary: '소스 추가',
    ctaSecondary: '요약 보기',
    screens: {
      '리서치 노트북': {
        title: '시장 조사 노트북',
        subtitle: '소스를 고르고 질문하면 출처와 함께 답을 받아요',
      },
    },
  },
  'tpl-app-ai-meeting-note': {
    brand: 'VoiceNote AI',
    tagline: '회의는 대화에 집중, 기록은 AI가',
    eyebrow: 'AI MEETING NOTES',
    headline: '회의가 끝나면 요약도 끝',
    subcopy: '녹음만 하면 화자별로 받아 적고, 결정 사항과 할 일을 자동으로 정리해요.',
    ctaPrimary: '녹음 시작',
    ctaSecondary: '요약 공유',
    screens: {
      'AI 회의 노트': {
        title: '주간 제품 회의',
        subtitle: '화자별 기록을 보며 정리된 액션 아이템을 확인하세요',
      },
    },
  },
  'tpl-app-ai-writing-copilot': {
    brand: 'LexDraft',
    tagline: '쓰는 동안 곁에서 돕는 AI 글쓰기 파트너',
    eyebrow: 'AI WRITING',
    headline: '첫 문장이 막힐 때, 함께 씁니다',
    subcopy: '문맥에 맞는 문장을 제안하고 톤과 구성까지 피드백해 주는 AI 에디터예요.',
    ctaPrimary: '새 문서',
    ctaSecondary: '공유하기',
    screens: {
      'AI 글쓰기 캔버스': {
        title: '제품 소개 초안',
        subtitle: '인라인 제안을 받아들이거나 AI에게 수정을 요청하세요',
      },
    },
  },
  'tpl-app-ai-video-studio': {
    brand: 'CineGen AI',
    tagline: '문장 하나로 시작하는 영상 제작',
    eyebrow: 'GENERATIVE VIDEO',
    headline: '글로 쓰면 장면이 됩니다',
    subcopy: '프롬프트로 장면을 생성하고 타임라인에서 다듬어 숏폼 영상을 완성하세요.',
    ctaPrimary: '장면 생성',
    ctaSecondary: '내보내기',
    screens: {
      'AI 영상 스튜디오': {
        title: '신제품 티저 영상',
        subtitle: '장면을 생성하고 스타일을 조정해 타임라인에 배치하세요',
      },
    },
  },
  'tpl-app-ai-chatbot-builder': {
    brand: 'LunaBot',
    tagline: '우리 회사 지식으로 답하는 상담 챗봇',
    eyebrow: 'AI SUPPORT',
    headline: '24시간 답하는 상담원을 만드세요',
    subcopy: 'FAQ와 문서를 연결하면 챗봇이 답하고, 어려운 문의는 상담원에게 넘겨요.',
    ctaPrimary: '챗봇 배포',
    ctaSecondary: '테스트하기',
    screens: {
      '챗봇 빌더': {
        title: '고객센터 챗봇',
        subtitle: '지식 소스를 연결하고 대화를 시뮬레이션해 보세요',
      },
    },
  },
  'tpl-app-ai-voice-dubbing': {
    brand: 'VocalCraft',
    tagline: '자연스러운 AI 목소리로 완성하는 더빙',
    eyebrow: 'AI VOICE',
    headline: '대본만 있으면 성우가 필요 없어요',
    subcopy: '화자별 목소리와 감정 톤을 고르면 자연스러운 더빙 오디오가 완성돼요.',
    ctaPrimary: '음성 생성',
    ctaSecondary: '내보내기',
    screens: {
      '보이스 더빙 스튜디오': {
        title: '브랜드 광고 더빙',
        subtitle: '대본을 다듬고 화자별 보이스 톤을 조절하세요',
      },
    },
  },
  'tpl-app-ai-code-review': {
    brand: 'DiffPilot',
    tagline: '머지 전에 AI가 먼저 읽는 코드 리뷰',
    eyebrow: 'AI CODE REVIEW',
    headline: '리뷰 대기 시간을 절반으로',
    subcopy: '변경된 코드를 AI가 검토해 버그와 보안 이슈를 짚고 수정안까지 제안해요.',
    ctaPrimary: '승인하기',
    ctaSecondary: '변경 요청',
    screens: {
      'PR 리뷰 워크벤치': {
        title: '결제 모듈 리팩토링',
        subtitle: '변경 파일과 AI가 짚은 이슈를 확인하고 승인하세요',
      },
    },
  },
  'tpl-app-whiteboard-miro': {
    brand: 'FlowBoard',
    tagline: '팀의 생각을 펼치는 끝없는 보드',
    eyebrow: 'VISUAL COLLAB',
    headline: '아이디어는 넓게, 정리는 함께',
    subcopy: '포스트잇과 다이어그램으로 브레인스토밍하고 팀원과 실시간으로 다듬으세요.',
    ctaPrimary: '새 보드',
    ctaSecondary: '팀 초대',
    screens: {
      '화이트보드 캔버스': {
        title: '2분기 기획 보드',
        subtitle: '포스트잇을 붙이고 팀원과 함께 아이디어를 정리하세요',
      },
    },
  },
  'tpl-app-form-survey-builder': {
    brand: 'FormCraft',
    tagline: '응답하고 싶어지는 설문을 쉽게',
    eyebrow: 'NO-CODE FORMS',
    headline: '코딩 없이 똑똑한 설문 만들기',
    subcopy: '질문을 끌어다 놓고 답변에 따라 다음 질문이 바뀌는 설문을 완성하세요.',
    ctaPrimary: '게시하기',
    ctaSecondary: '미리보기',
    screens: {
      '폼 에디터': {
        title: '고객 만족도 조사',
        subtitle: '질문 블록을 추가하고 답변별 분기 로직을 설정하세요',
      },
    },
  },
  'tpl-app-shorts-video-editor': {
    brand: 'CutFlow Web',
    tagline: '설치 없이 브라우저에서 바로 편집',
    eyebrow: 'SHORTS EDITOR',
    headline: '숏폼 한 편, 브라우저에서 뚝딱',
    subcopy: '가로·세로 화면을 자유롭게 바꾸고 자막과 효과를 더해 바로 내보내세요.',
    ctaPrimary: '내보내기',
    ctaSecondary: '미디어 추가',
    screens: {
      '영상 편집기': {
        title: '여행 브이로그',
        subtitle: '클립을 타임라인에 올리고 효과와 자막을 더하세요',
      },
    },
  },
  'tpl-app-slide-deck-maker': {
    brand: 'DeckFlow',
    tagline: '주제만 넣으면 완성되는 발표 자료',
    eyebrow: 'AI PRESENTATION',
    headline: '발표 자료, 밤새지 말고 10분에',
    subcopy: '주제를 입력하면 AI가 구성과 디자인을 잡아주고 원클릭으로 다시 꾸며줘요.',
    ctaPrimary: '발표하기',
    ctaSecondary: '공유하기',
    screens: {
      '슬라이드 에디터': {
        title: '투자 유치 발표',
        subtitle: '슬라이드를 편집하고 테마와 AI 리디자인을 적용하세요',
      },
    },
  },
  'tpl-app-newsletter-editor': {
    brand: 'MailCraft',
    tagline: '열어보고 싶은 뉴스레터를 만드는 곳',
    eyebrow: 'NEWSLETTER',
    headline: '구독자가 기다리는 뉴스레터',
    subcopy: '블록으로 쉽게 쓰고, 제목 A/B 테스트로 오픈율 높은 메일을 보내세요.',
    ctaPrimary: '발송 예약',
    ctaSecondary: '테스트 발송',
    screens: {
      '뉴스레터 에디터': {
        title: '11월 넷째 주 소식',
        subtitle: '본문 블록을 편집하고 발송 대상과 제목을 정하세요',
      },
    },
  },
  'tpl-app-link-site-builder': {
    brand: 'BentoSite',
    tagline: '나를 소개하는 링크 하나',
    eyebrow: 'LINK IN BIO',
    headline: '흩어진 링크를 예쁜 한 장으로',
    subcopy: 'SNS와 포트폴리오, 쇼핑 링크를 블록으로 모아 나만의 사이트를 만드세요.',
    ctaPrimary: '게시하기',
    ctaSecondary: '도메인 연결',
    screens: {
      '사이트 빌더': {
        title: '내 프로필 사이트',
        subtitle: '블록과 테마를 고르고 실시간 미리보기로 확인하세요',
      },
    },
  },
  'tpl-app-design-token-studio': {
    brand: 'TokenForge',
    tagline: '디자인과 코드를 잇는 단 하나의 기준',
    eyebrow: 'DESIGN SYSTEM',
    headline: '컬러 하나 바꾸면 전부 바뀝니다',
    subcopy: '시맨틱 컬러와 간격, 반경을 정의하고 CSS 변수로 바로 내보내세요.',
    ctaPrimary: '코드 내보내기',
    ctaSecondary: '팀 공유',
    screens: {
      '토큰 스튜디오': {
        title: '브랜드 토큰',
        subtitle: '팔레트를 조정하며 대비율과 반경 값을 확인하세요',
      },
    },
  },
  'tpl-app-music-lofi-player': {
    brand: 'LoFiWave',
    tagline: '공부하고 일할 때 곁에 두는 음악',
    eyebrow: 'LO-FI RADIO',
    headline: '집중이 필요할 땐 Lo-Fi 한 곡',
    subcopy: '공부·작업·휴식 무드에 맞춘 플레이리스트를 끊김 없이 들어보세요.',
    ctaPrimary: '재생하기',
    ctaSecondary: '저장하기',
    screens: {
      '웹 뮤직 플레이어': {
        title: '새벽 작업용 Lo-Fi',
        subtitle: '플레이리스트를 고르고 트랙을 재생해 보세요',
      },
    },
  },
  'tpl-app-interactive-coding-lms': {
    brand: 'CodeLab',
    tagline: '읽기보다 직접 풀며 배우는 코딩',
    eyebrow: 'LEARN BY CODING',
    headline: '직접 짜고 바로 채점받으세요',
    subcopy: '브라우저에서 코드를 실행하고 테스트 결과와 힌트로 실력을 키우세요.',
    ctaPrimary: '제출하기',
    ctaSecondary: '힌트 보기',
    screens: {
      '코딩 실습실': {
        title: '두 수의 합 찾기',
        subtitle: '문제를 읽고 코드를 작성한 뒤 테스트를 실행하세요',
      },
    },
  },
  'tpl-app-social-scheduler': {
    brand: 'PostPulse',
    tagline: '모든 SNS 발행을 한 캘린더에서',
    eyebrow: 'SOCIAL PLANNER',
    headline: '한 번 쓰고, 모든 채널에 예약',
    subcopy: '인스타그램부터 유튜브까지 게시물을 모아 두고 가장 좋은 시간에 발행하세요.',
    ctaPrimary: '새 게시물',
    ctaSecondary: '캘린더',
    screens: {
      '콘텐츠 스케줄러': {
        title: '이번 주 발행 일정',
        subtitle: '채널별 대기 게시물을 확인하고 시간대에 배치하세요',
      },
    },
  },
  'tpl-app-notion-database': {
    brand: 'ChronoDesk',
    tagline: '문서와 데이터가 함께 사는 워크스페이스',
    eyebrow: 'ALL-IN-ONE',
    headline: '표, 보드, 캘린더를 하나로',
    subcopy: '같은 데이터를 원하는 보기로 바꿔 보고, 팀의 문서를 한곳에 정리하세요.',
    ctaPrimary: '새 항목',
    ctaSecondary: '보기 추가',
    screens: {
      '올인원 DB': {
        title: '프로젝트 로드맵',
        subtitle: '표·보드·캘린더 보기로 프로젝트 진행을 관리하세요',
      },
    },
  },
  'tpl-app-timeblock-calendar': {
    brand: 'BlockTime',
    tagline: '할 일을 시간 위에 올려두는 플래너',
    eyebrow: 'TIME BLOCKING',
    headline: '할 일을 일정에 바로 끌어다 놓기',
    subcopy: '여러 캘린더를 한 화면에 모으고 오늘 할 일을 시간 블록으로 계획하세요.',
    ctaPrimary: '일정 추가',
    ctaSecondary: '오늘 보기',
    screens: {
      '주간 타임블록': {
        title: '이번 주',
        subtitle: '주간 일정을 보며 할 일을 빈 시간에 배치하세요',
      },
    },
  },
  'tpl-app-pomodoro-focus': {
    brand: 'CalmFocus',
    tagline: '25분의 몰입, 5분의 휴식',
    eyebrow: 'DEEP WORK',
    headline: '방해 없이 25분, 깊게 몰입',
    subcopy: '집중 타이머와 빗소리, Lo-Fi를 섞어 나만의 몰입 환경을 만드세요.',
    ctaPrimary: '집중 시작',
    ctaSecondary: '사운드 믹스',
    screens: {
      '딥워크 포커스': {
        title: '오늘의 집중',
        subtitle: '타이머를 시작하고 배경 소리와 루틴을 조절하세요',
      },
    },
  },
  'tpl-app-readwise-bookmarks': {
    brand: 'MarkRead',
    tagline: '나중에 읽을 글을, 정말 읽게 만드는 곳',
    eyebrow: 'READ LATER',
    headline: '저장만 하던 글, 이제 끝까지',
    subcopy: '아티클을 태그로 정리하고 밑줄 친 문장을 모아 다시 꺼내 보세요.',
    ctaPrimary: '링크 저장',
    ctaSecondary: '하이라이트',
    screens: {
      '북마크 리더': {
        title: '읽을거리',
        subtitle: '저장한 아티클을 읽고 중요한 문장에 형광펜을 그으세요',
      },
    },
  },
  'tpl-app-second-brain-journal': {
    brand: 'MindVault',
    tagline: '하루의 생각을 쌓아 나만의 지식으로',
    eyebrow: 'DAILY JOURNAL',
    headline: '오늘을 기록하면 내일이 선명해져요',
    subcopy: '짧은 회고와 습관 체크를 매일 남기고, 1년의 흐름을 한눈에 돌아보세요.',
    ctaPrimary: '오늘 쓰기',
    ctaSecondary: '회고 보기',
    screens: {
      '데일리 저널': {
        title: '11월 29일 일요일',
        subtitle: '오늘의 회고를 쓰고 습관 달성 여부를 체크하세요',
      },
    },
  },
  'tpl-app-subscription-tracker': {
    brand: 'SubTrack',
    tagline: '새는 구독료를 찾아주는 머니 트래커',
    eyebrow: 'MONEY TRACKER',
    headline: '매달 빠져나가는 돈, 다 보여요',
    subcopy: '구독과 고정비를 한곳에 모으고 다가오는 결제일을 미리 알려드려요.',
    ctaPrimary: '구독 추가',
    ctaSecondary: '리포트',
    screens: {
      '구독 · 현금흐름': {
        title: '이번 달 고정비',
        subtitle: '구독 지출과 예산, 다가오는 결제 일정을 확인하세요',
      },
    },
  },
  'tpl-app-study-flashcards': {
    brand: 'RecallDeck',
    tagline: '잊기 직전에 다시 보는 똑똑한 암기',
    eyebrow: 'SPACED REPETITION',
    headline: '외운 건 오래, 공부는 짧게',
    subcopy: '망각 곡선에 맞춰 복습할 카드만 골라 주니 하루 10분이면 충분해요.',
    ctaPrimary: '복습 시작',
    ctaSecondary: '새 덱',
    screens: {
      '오늘의 복습 덱': {
        title: '오늘의 복습',
        subtitle: '오늘 복습할 카드를 풀고 연속 학습 기록을 이어가세요',
      },
    },
  },
  'tpl-app-resume-live-builder': {
    brand: 'ResumeLive',
    tagline: '쓰는 즉시 완성되는 이력서',
    eyebrow: 'RESUME BUILDER',
    headline: '입력하면 바로 완성되는 이력서',
    subcopy: '경력과 프로젝트를 채우면 깔끔한 A4 이력서가 실시간으로 만들어져요.',
    ctaPrimary: 'PDF 저장',
    ctaSecondary: '링크 공유',
    screens: {
      '이력서 빌더': {
        title: '내 이력서',
        subtitle: '오른쪽에서 경력을 편집하면 왼쪽에 바로 반영돼요',
      },
    },
  },
  'tpl-app-team-chat-slack': {
    brand: 'RelayHQ',
    tagline: '팀의 대화가 일이 되는 곳',
    eyebrow: 'TEAM CHAT',
    headline: '메일 대신, 채널에서 빠르게',
    subcopy: '주제별 채널과 스레드로 대화를 정리하고 필요한 파일을 바로 공유하세요.',
    ctaPrimary: '팀 초대',
    ctaSecondary: '새 채널',
    screens: {
      '팀 채널 채팅': {
        title: '# 제품-개발',
        subtitle: '채널 대화를 확인하고 스레드에서 이어서 답하세요',
      },
    },
  },
  'tpl-app-modern-email-client': {
    brand: 'SwiftMail',
    tagline: '받은편지함을 비우는 가장 빠른 방법',
    eyebrow: 'AI INBOX',
    headline: '긴 메일은 요약, 답장은 한 번에',
    subcopy: 'AI가 메일을 요약하고 답장 초안을 써 주니 받은편지함이 금세 비워져요.',
    ctaPrimary: '새 메일',
    ctaSecondary: '모두 읽음',
    screens: {
      '스마트 인박스': {
        title: '받은편지함',
        subtitle: 'AI 요약을 확인하고 추천 답장으로 바로 회신하세요',
      },
    },
  },
  'tpl-app-linear-triage-inbox': {
    brand: 'Triagely',
    tagline: '쏟아지는 알림을 할 일로 정리',
    eyebrow: 'ISSUE TRIAGE',
    headline: '중요한 이슈부터 먼저 처리하기',
    subcopy: '흩어진 알림과 버그 제보를 한곳에 모아 담당자와 우선순위를 빠르게 정하세요.',
    ctaPrimary: '새 이슈',
    ctaSecondary: '모두 보관',
    screens: {
      '이슈 트리아지': {
        title: '트리아지',
        subtitle: '들어온 이슈를 검토하고 담당자와 우선순위를 지정하세요',
      },
    },
  },
  'tpl-app-cal-meeting-scheduler': {
    brand: 'MeetLink',
    tagline: '링크 하나로 끝나는 미팅 잡기',
    eyebrow: 'SCHEDULING',
    headline: '시간 맞추는 메일은 이제 그만',
    subcopy: '가능한 시간을 공유하면 상대가 직접 골라 예약하고 화상 링크도 자동 생성돼요.',
    ctaPrimary: '새 링크',
    ctaSecondary: '링크 복사',
    screens: {
      '예약 링크 관리': {
        title: '이벤트 유형',
        subtitle: '미팅 종류별 예약 링크와 가능한 시간을 관리하세요',
      },
    },
  },
  'tpl-app-async-video-loom': {
    brand: 'ClipAsync',
    tagline: '회의 대신 짧은 영상으로 전하기',
    eyebrow: 'ASYNC VIDEO',
    headline: '설명은 영상으로, 회의는 줄이고',
    subcopy: '화면을 녹화해 공유하면 팀원이 원하는 시점에 보고 장면별로 댓글을 남겨요.',
    ctaPrimary: '녹화 시작',
    ctaSecondary: '링크 공유',
    screens: {
      '녹화 클립 보기': {
        title: '신규 기능 데모',
        subtitle: '영상을 보며 원하는 장면에 댓글을 남기세요',
      },
    },
  },
  'tpl-app-team-retro-board': {
    brand: 'RetroPulse',
    tagline: '솔직하고 가벼운 팀 회고',
    eyebrow: 'SPRINT RETRO',
    headline: '30분 회고로 다음 스프린트를 더 낫게',
    subcopy: '잘한 점과 아쉬운 점을 포스트잇에 남기고 투표로 다음 액션을 정하세요.',
    ctaPrimary: '회고 시작',
    ctaSecondary: '팀 초대',
    screens: {
      '스프린트 회고 보드': {
        title: '스프린트 24 회고',
        subtitle: 'Keep·Problem·Try 카드를 쓰고 투표해 주세요',
      },
    },
  },
  'tpl-app-client-portal': {
    brand: 'ClientDesk',
    tagline: '고객과 함께 보는 프로젝트 현황판',
    eyebrow: 'CLIENT PORTAL',
    headline: '진행 상황, 묻기 전에 보여주세요',
    subcopy: '일정과 산출물, 청구서를 한곳에서 공유해 고객과의 소통을 깔끔하게.',
    ctaPrimary: '파일 공유',
    ctaSecondary: '청구서',
    screens: {
      '클라이언트 홈': {
        title: '브랜드 리뉴얼 프로젝트',
        subtitle: '진행률과 공유 파일, 청구 내역을 확인하세요',
      },
    },
  },
  'tpl-app-design-feedback-review': {
    brand: 'PinReview',
    tagline: '시안 위에 바로 남기는 피드백',
    eyebrow: 'DESIGN REVIEW',
    headline: '피드백은 정확하게, 컨펌은 빠르게',
    subcopy: '시안 위 원하는 위치에 핀을 꽂아 의견을 남기고 승인 상태까지 관리하세요.',
    ctaPrimary: '승인하기',
    ctaSecondary: '수정 요청',
    screens: {
      '시안 피드백 리뷰': {
        title: '앱 메인 시안 v3',
        subtitle: '시안에 핀 코멘트를 남기고 승인 여부를 정하세요',
      },
    },
  },
  'tpl-app-supabase-table-studio': {
    brand: 'BaseStudio',
    tagline: '스프레드시트처럼 쉬운 데이터베이스',
    eyebrow: 'DATABASE',
    headline: '데이터를 보고, 쿼리하고, 고치기',
    subcopy: '테이블을 시트처럼 편집하고 SQL로 원하는 데이터를 바로 꺼내 보세요.',
    ctaPrimary: '쿼리 실행',
    ctaSecondary: '새 테이블',
    screens: {
      'DB 테이블 스튜디오': {
        title: 'orders 테이블',
        subtitle: '스키마를 탐색하고 SQL 쿼리 결과를 그리드로 보세요',
      },
    },
  },
  'tpl-app-postman-api-client': {
    brand: 'ReqLab',
    tagline: 'API를 보내고, 읽고, 공유하는 작업대',
    eyebrow: 'API CLIENT',
    headline: '요청 한 번에 응답까지 한눈에',
    subcopy: '컬렉션으로 API를 정리하고 요청을 보내 JSON 응답과 웹훅 로그를 확인하세요.',
    ctaPrimary: '요청 보내기',
    ctaSecondary: '컬렉션 공유',
    screens: {
      'API 워크벤치': {
        title: '주문 생성 API',
        subtitle: '요청을 구성해 보내고 응답 본문과 헤더를 확인하세요',
      },
    },
  },
  'tpl-app-log-apm-explorer': {
    brand: 'TraceOps',
    tagline: '장애의 원인을 가장 먼저 찾는 관제',
    eyebrow: 'OBSERVABILITY',
    headline: '에러가 터지기 전에 먼저 알기',
    subcopy: '로그를 실시간으로 검색하고 에러 급증과 서비스 상태를 한 화면에서 추적하세요.',
    ctaPrimary: '알림 설정',
    ctaSecondary: '쿼리 저장',
    screens: {
      '로그 · APM 탐색기': {
        title: '로그 탐색기',
        subtitle: '로그를 검색하고 시간대별 에러 추이를 살펴보세요',
      },
    },
  },
  'tpl-app-feature-flag-ab': {
    brand: 'FlagShip',
    tagline: '배포와 출시를 분리하는 가장 안전한 방법',
    eyebrow: 'FEATURE FLAGS',
    headline: '새 기능은 1%부터 안전하게',
    subcopy: '사용자 비율을 조절하며 기능을 출시하고 실험 결과로 다음 결정을 내리세요.',
    ctaPrimary: '새 플래그',
    ctaSecondary: '실험 결과',
    screens: {
      '피처 플래그 관리': {
        title: '피처 플래그',
        subtitle: '환경별 롤아웃 비율과 실험 전환율을 관리하세요',
      },
    },
  },
  'tpl-app-automation-n8n': {
    brand: 'FlowPipe',
    tagline: '반복 업무는 자동화에게 맡기세요',
    eyebrow: 'AUTOMATION',
    headline: '앱과 앱을 잇고 반복은 지우기',
    subcopy: '트리거와 액션을 연결해 웹훅부터 알림까지 코드 없이 자동화하세요.',
    ctaPrimary: '실행하기',
    ctaSecondary: '실행 로그',
    screens: {
      '자동화 빌더': {
        title: '신규 주문 알림',
        subtitle: '노드를 연결하고 트리거와 환경 변수를 설정하세요',
      },
    },
  },
  'tpl-app-invoice-quote-maker': {
    brand: 'BillCraft',
    tagline: '견적부터 청구까지 3분이면 충분',
    eyebrow: 'INVOICING',
    headline: '견적서, 쓰는 동안 완성됩니다',
    subcopy: '항목과 금액을 입력하면 인보이스가 실시간으로 만들어지고 바로 발행돼요.',
    ctaPrimary: '발행하기',
    ctaSecondary: 'PDF 저장',
    screens: {
      '견적 · 인보이스 생성': {
        title: '새 견적서',
        subtitle: '청구 항목을 입력하고 미리보기로 확인해 발행하세요',
      },
    },
  },
  'tpl-app-seo-audit-analyzer': {
    brand: 'VitalCheck',
    tagline: '검색과 속도를 함께 챙기는 사이트 진단',
    eyebrow: 'SEO AUDIT',
    headline: '느린 사이트, 원인부터 찾아드려요',
    subcopy: '검색 노출과 로딩 속도를 진단하고 고쳐야 할 문제를 우선순위대로 알려드려요.',
    ctaPrimary: '진단 시작',
    ctaSecondary: '리포트 받기',
    screens: {
      'SEO · 성능 리포트': {
        title: '사이트 진단 리포트',
        subtitle: '성능 지표와 지역별 속도, 발견된 이슈를 확인하세요',
      },
    },
  },
  'tpl-app-shortlink-utm-tool': {
    brand: 'LinkPulse',
    tagline: '링크 하나로 캠페인 성과를 추적',
    eyebrow: 'LINK ANALYTICS',
    headline: '어디서 왔는지, 링크가 알려줘요',
    subcopy: '짧은 링크와 QR 코드를 만들고 지역·기기별 클릭을 실시간으로 분석하세요.',
    ctaPrimary: '링크 만들기',
    ctaSecondary: 'QR 받기',
    screens: {
      '단축 링크 · UTM 관리': {
        title: '내 링크',
        subtitle: '캠페인별 클릭 수와 유입 경로, QR 코드를 관리하세요',
      },
    },
  },
  'tpl-flow-vibe-coding-app': {
    brand: 'Vibeforge',
    tagline: '말하면 만들어지고, 누르면 배포되는 앱',
    eyebrow: 'AI APP BUILDER',
    headline: '오늘 떠올린 앱, 오늘 출시하기',
    subcopy: '한 줄로 설명하면 AI가 앱을 만들고, 클릭 한 번으로 실제 서비스에 배포해요.',
    ctaPrimary: '만들기 시작',
    ctaSecondary: '예시 보기',
    screens: {
      '1. 프롬프트 시작 홈': {
        title: '무엇을 만들까요?',
        subtitle: '만들고 싶은 앱을 설명하거나 예시로 시작하세요',
      },
      '2. AI 코드 · 프리뷰 에디터': {
        title: '예약 관리 앱',
        subtitle: 'AI와 대화하며 코드와 실시간 미리보기를 다듬으세요',
      },
      '3. 원클릭 배포 · 시크릿': {
        title: '배포 설정',
        subtitle: '환경 변수를 등록하고 배포 상태를 확인하세요',
      },
    },
  },
  'tpl-flow-team-workspace-suite': {
    brand: 'Huddlebase',
    tagline: '대화, 업무, 문서를 하나의 워크스페이스로',
    eyebrow: 'ALL-IN-ONE',
    headline: '팀의 모든 일을 한 곳에서',
    subcopy: '채널 대화에서 바로 이슈를 만들고, 진행과 문서까지 끊김 없이 이어가세요.',
    ctaPrimary: '팀 초대',
    ctaSecondary: '둘러보기',
    screens: {
      '1. 팀 채널 채팅': {
        title: '# 제품-개발',
        subtitle: '채널 대화를 보고 스레드로 이어서 답하세요',
      },
      '2. 스프린트 칸반': {
        title: '스프린트 24',
        subtitle: '카드를 옮기며 이번 스프린트 진행 상황을 관리하세요',
      },
      '3. 팀 위키 · DB': {
        title: '팀 위키',
        subtitle: '팀 문서와 데이터를 원하는 보기로 정리하세요',
      },
      '4. 워크스페이스 설정': {
        title: '워크스페이스 설정',
        subtitle: '멤버와 요금제, 결제 정보를 관리하세요',
      },
    },
  },
  'tpl-flow-form-builder-analytics': {
    brand: 'Surveyloop',
    tagline: '설문을 만들고 응답을 인사이트로',
    eyebrow: 'FORMS & INSIGHTS',
    headline: '만들고, 보내고, 바로 분석하기',
    subcopy: '설문을 손쉽게 만들고 쌓이는 응답을 차트와 표로 실시간 확인하세요.',
    ctaPrimary: '새 설문',
    ctaSecondary: '응답 보기',
    screens: {
      '1. 내 폼 목록': {
        title: '내 설문',
        subtitle: '진행 중인 설문과 응답 수, 완료율을 확인하세요',
      },
      '2. 폼 캔버스 에디터': {
        title: '고객 만족도 조사',
        subtitle: '질문을 추가하고 답변별 분기 로직을 설정하세요',
      },
      '3. 응답 통계 리포트': {
        title: '응답 리포트',
        subtitle: '응답 추이와 문항별 결과를 차트로 확인하세요',
      },
    },
  },
  'tpl-flow-personal-pkm-suite': {
    brand: 'Mindgarden',
    tagline: '집중, 일정, 기록을 한 데스크에서',
    eyebrow: 'PERSONAL OS',
    headline: '집중하고, 계획하고, 기억하기',
    subcopy: '집중 타이머와 주간 일정, 나만의 지식 DB로 하루를 단단하게 설계하세요.',
    ctaPrimary: '집중 시작',
    ctaSecondary: '오늘 일정',
    screens: {
      '1. 포모도로 포커스': {
        title: '오늘의 집중',
        subtitle: '타이머를 시작하고 배경 소리를 골라 몰입하세요',
      },
      '2. 주간 타임블록': {
        title: '이번 주',
        subtitle: '할 일을 빈 시간에 배치해 한 주를 계획하세요',
      },
      '3. 세컨드 브레인 DB': {
        title: '지식 저장소',
        subtitle: '메모와 자료를 표·보드 보기로 정리하세요',
      },
    },
  },
  'tpl-flow-cal-scheduler': {
    brand: 'Slotwise',
    tagline: '링크 하나로 끝나는 미팅 잡기',
    eyebrow: 'SCHEDULING',
    headline: '미팅 잡기, 메일 한 통이면 끝',
    subcopy: '예약 링크를 보내면 상대가 시간을 고르고 캘린더 초대까지 자동으로 발송돼요.',
    ctaPrimary: '새 링크',
    ctaSecondary: '링크 복사',
    screens: {
      '1. 예약 링크 관리': {
        title: '이벤트 유형',
        subtitle: '미팅 종류별 예약 링크와 가능한 시간을 관리하세요',
      },
      '2. 공개 시간대 선택': {
        title: '30분 커피챗',
        subtitle: '편한 날짜와 시간을 고르고 연락처를 남겨 주세요',
      },
      '3. 예약 확정 안내': {
        title: '예약 확정',
        subtitle: '캘린더 초대와 화상 회의 링크를 메일로 보냈어요',
      },
    },
  },
  'tpl-flow-webapp-pwa-pair': {
    brand: 'Pocketdesk',
    tagline: '책상에서도, 이동 중에도 같은 대화',
    eyebrow: 'WEB + MOBILE',
    headline: '어디서든 끊기지 않는 팀 대화',
    subcopy: '데스크톱에서 하던 대화를 휴대폰에서 그대로 이어가세요.',
    ctaPrimary: '앱 설치',
    ctaSecondary: '팀 초대',
    screens: {
      '데스크톱 3단 웹앱 (1280px)': {
        title: '# 제품-개발',
        subtitle: '채널과 대화, 스레드를 한 화면에서 확인하세요',
      },
      '모바일 PWA 뷰 (390px)': {
        title: '# 제품-개발',
        subtitle: '이동 중에도 채널 대화를 확인하고 답하세요',
      },
    },
  },
};
