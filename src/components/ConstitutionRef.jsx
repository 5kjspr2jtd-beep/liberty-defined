export default function ConstitutionRef({ data }) {
  return (
    <div className="bg-dark-hover border border-dark-border rounded-lg p-5 mb-4">
      <span className="inline-block bg-gold/15 text-gold text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4 font-mono">
        {data.document}
      </span>
      <p className="text-text-primary text-[15px] leading-relaxed mb-4 italic font-body">
        &ldquo;{data.text}&rdquo;
      </p>
      <p className="text-text-secondary text-[13px] leading-relaxed font-body">
        {data.explanation}
      </p>
    </div>
  );
}
