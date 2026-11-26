import { useEffect } from 'react';
import { Link } from 'react-router';
import { btnPrimary, btnSecondary, siteContainer } from '@/components/layout/siteUi';

export function NotFoundPage() {
  useEffect(() => {
    document.title = '페이지를 찾을 수 없습니다 · Modu';
  }, []);

  return (
    <div className="py-24">
      <div className={`${siteContainer} max-w-xl text-center`}>
        <div className="font-mono text-[13px] font-semibold text-[var(--studio-accent)]">404</div>
        <h1 className="mt-2 text-[28px] font-bold tracking-[-0.03em]">
          요청한 페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--studio-text-secondary)]">
          주소가 바뀌었거나 존재하지 않는 경로입니다. 홈으로 돌아가거나 스튜디오를 바로 열 수
          있습니다.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className={btnPrimary}>
            Modu 홈으로
          </Link>
          <Link to="/projects" className={btnSecondary}>
            내 프로젝트
          </Link>
          <Link to="/studio" className={btnSecondary}>
            스튜디오 열기
          </Link>
        </div>
      </div>
    </div>
  );
}
