export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={"inline-flex items-center gap-2 " + className}>
      <span aria-hidden className="grid size-7 place-items-center bg-foreground">
        <span className="size-3.5 bg-accent" />
      </span>
      <span className="font-extrabold tracking-tighter text-lg uppercase leading-none">
        Primo<span className="text-accent">.</span>
      </span>
    </span>
  );
}
