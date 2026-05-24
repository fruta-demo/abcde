import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="border-t border-grey200 bg-white px-5 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-subtitle text-grey900">GOD</p>
          <p className="text-body-small text-grey500">made with GOD</p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-caption">회사 정보 placeholder</p>
          <p className="text-caption">
            <a href="mailto:hello@godweb.com" className="text-link">
              hello@godweb.com
            </a>
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link href="#" className="text-caption text-grey500">
            이용약관
          </Link>
          <Link href="#" className="text-caption text-grey500">
            개인정보처리방침
          </Link>
        </div>
      </div>
    </footer>
  );
}
