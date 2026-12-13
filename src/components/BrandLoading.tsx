import { AxiomLogo } from "./AxiomLogo";

export function BrandLoading({ message }: { message: string }) {
  return (
    <div
      role="status"
      className="grid min-h-screen place-content-center justify-items-center gap-4 text-muted-foreground"
    >
      <AxiomLogo size={48} animation="intro" decorative />
      {message}
    </div>
  );
}
