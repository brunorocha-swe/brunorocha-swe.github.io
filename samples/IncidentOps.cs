public sealed record Signal(string Source, int Status, string? TraceId, int? Upstream = null);

public sealed record Finding(Signal Timeout, Signal Cancellation);

public sealed class Investigation
{
    private Signal[]? checkpoint;
    public IReadOnlyList<Finding>? Report { get; private set; }

    // Single worker. A crash is modeled by throwing after the checkpoint.
    public void Run(Func<IEnumerable<Signal>> collect, Action beforeAnalysis)
    {
        if (Report is not null) return;
        checkpoint ??= collect().ToArray(); // An empty batch also counts as collected.
        beforeAnalysis();

        var timeouts = checkpoint
            .Where(s => s.Status == 504 && !string.IsNullOrWhiteSpace(s.TraceId))
            .ToLookup(s => s.TraceId);

        Report = checkpoint
            .Where(s => s.Status == 499 && s.Upstream == 504)
            .SelectMany(cancel => timeouts[cancel.TraceId],
                (cancel, timeout) => new Finding(timeout, cancel))
            .ToList().AsReadOnly();
    }
}
