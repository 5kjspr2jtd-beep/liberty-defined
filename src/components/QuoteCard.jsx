export default function QuoteCard({ quote }) {
  return (
    <div className="border-l-[4px] border-gold bg-dark-card rounded-r-lg p-5 pl-6 mb-4">
      <p className="text-text-primary text-[16px] leading-relaxed italic font-body mb-4">
        &ldquo;{quote.text}&rdquo;
      </p>
      <div className="border-t border-dark-border pt-3">
        <p className="text-text-secondary text-[13px] leading-relaxed font-body">
          {quote.explanation}
        </p>
      </div>
    </div>
  );
}
