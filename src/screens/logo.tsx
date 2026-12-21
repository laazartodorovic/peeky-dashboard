/*
  The Peeky logotype: "peeky" in Funnel Display SemiBold, tight, its x-height held
  to Inter's so it sits at the size of the text around it. The face loads with the page
  (lib/logotypes.ts); its look is in theme.css (.el-wordmark).
*/

export function PeekyWordmark({ className }: { className?: string }) {
  return <span className={className ? `el-wordmark ${className}` : "el-wordmark"}>peeky</span>;
}
