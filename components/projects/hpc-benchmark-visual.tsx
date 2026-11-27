export function HpcBenchmarkVisual() {
  return (
    <div className="flex h-full flex-col justify-between bg-surface-elevated/60 p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          Ramanujan Universe Cluster · Benchmarks
        </span>
        <span className="rounded border border-accent-brand/30 bg-accent-brand-muted px-2 py-0.5 font-mono text-[10px] text-accent-brand">
          LGG MRI (3,929 SLICES)
        </span>
      </div>

      {/* Preprocessing Speedup Bar Comparison */}
      <div className="my-5 space-y-4">
        <div>
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Preprocessing Throughput (Relative Speedup)
          </p>
          <div className="space-y-2.5">
            <div>
              <div className="mb-1 flex justify-between font-mono text-xs">
                <span className="text-muted-foreground">Sequential CPU (1 Thread)</span>
                <span className="text-muted-foreground">1.0× baseline</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-sm bg-border">
                <div className="h-full w-[16.6%] rounded-sm bg-muted-foreground/50" />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-xs">
                <span className="font-medium text-foreground">OpenMP Parallel (32 Threads)</span>
                <span className="font-semibold text-accent-brand">6.0× speedup</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-sm bg-border">
                <div className="h-full w-full rounded-sm bg-accent-brand" />
              </div>
            </div>
          </div>
        </div>

        {/* CUDA Kernels & Segmentation Metrics */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              U-Net Dice Score
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-foreground">
              0.698
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              U-Net IoU Score
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-foreground">
              0.536
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
        <span>CUDA: Gaussian · HistEq · Sobel</span>
        <span>110 Patients</span>
      </div>
    </div>
  );
}
