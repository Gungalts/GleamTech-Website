export function Logo({ mono = false }: { mono?: boolean }) {
  return (
    <span className="flex items-center gap-2 text-[15px] font-semibold tracking-tight text-foreground">
      <img src={mono ? "/logo-bw.png" : "/logo.png"} alt="" className="h-7 w-7" />
      Gleam Tech
    </span>
  );
}
