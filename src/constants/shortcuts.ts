export interface ShortcutGroup {
  id: string;
  title: string;
  items: Array<[keys: string, description: string]>;
}

/** Single source of truth for the studio shortcut modal and the /guide reference table. */
export const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    id: 'tools',
    title: '도구 및 직접 그리기',
    items: [
      ['V', '선택 / 이동 도구'],
      ['F', '프레임 직접 그리기 (드래그)'],
      ['R', '카드 · 박스 직접 그리기 (드래그)'],
      ['T', '텍스트 입력 · 인라인 편집'],
      ['A', '프로토타입 플로우 연결'],
      ['P', 'UX 주석 핀 배치'],
      ['H / Space', '캔버스 손바닥 이동'],
      ['B', '전체화면 컴포넌트 시각 도감'],
    ],
  },
  {
    id: 'editing',
    title: '편집 및 조립',
    items: [
      ['⌘Z / ⇧⌘Z', '실행 취소 / 다시 실행'],
      ['⌘D / Alt+드래그', '선택 레이어 복제'],
      ['⌘G / ⇧⌘G', '그룹 묶기 / 그룹 해제'],
      ['⇧A', '오토 레이아웃으로 묶기'],
      ['⌥⌘C / ⌥⌘V', '스타일 복사 / 붙여넣기'],
      ['방향키 / ⇧방향키', '1px / 8px 정밀 이동 (Nudge)'],
      ['더블 클릭 / Enter', '텍스트 인라인 직접 편집'],
      ['Del / Backspace', '선택 레이어 삭제'],
    ],
  },
  {
    id: 'workspace',
    title: '측정 및 워크스페이스',
    items: [
      ['Alt + 호버', '선택 요소와 주변 픽셀 간격 측정'],
      ['/ 또는 ⌘K', '빠른 모듈 검색 및 삽입'],
      ['⇧1 / ⇧0', '화면 맞춤 / 100% 실제 크기'],
      ['⇧R', '픽셀 눈금자 표시 / 숨기기'],
      ['⇧M', 'Set-of-Mark 스펙 번호 토글'],
      ['⇧F', '단일 화면 / 플로우 맵 전환'],
      ['⌘\\', '좌우 패널 숨기기 (집중 모드)'],
      ['⌘V (이미지)', '클립보드 레퍼런스 보드 붙여넣기'],
      ['Alt + 드래그', '슬롯 스냅 우회 (자유 배치)'],
    ],
  },
];
