import Mark from "./_components/Mark";
import { ArrowLink } from "./_components/ui";
import Lang from "./_components/Lang";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center wrap py-32">
      <p className="text-[64px] font-semibold leading-none md:text-[120px]">
        <Mark />
      </p>
      <h1 className="mt-8 text-[24px] font-semibold tracking-[-0.02em] md:text-[32px]">
        Page not found.
      </h1>
      <p className="mt-3 text-[16px] text-mute">
        <Lang
          en="The page you are looking for does not exist or has moved."
          ko="찾으시는 페이지가 없거나 주소가 바뀌었어요."
        />
      </p>
      <ArrowLink href="/" back className="mt-10">
        Back to home
      </ArrowLink>
    </main>
  );
}
