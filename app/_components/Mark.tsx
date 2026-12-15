// 스튜디오 타마의 ( * ) 마크예요. 괄호가 공간을 감싸고, 별이 그 안의 개념(아이디어)을 뜻해요.
// 크기는 글자 크기(text-sm, text-4xl 등)를 따라가요.
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-block whitespace-nowrap ${className}`}>
      (<span className="mark-star">*</span>)
    </span>
  );
}
