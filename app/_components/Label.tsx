// 섹션 이름표예요. 스튜디오 타마의 괄호 모티프로 감싸요. 예) (Projects)
export default function Label({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-[15px] text-mute ${className}`}>
      ({children})
    </p>
  );
}
