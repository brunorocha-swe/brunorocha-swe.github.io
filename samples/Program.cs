var checks = 0;
void Check(bool condition, string scenario)
{
    if (!condition) throw new InvalidOperationException(scenario);
    Console.WriteLine($"PASS  {scenario}");
    checks++;
}

var inventory = new Inventory();
var order = new Order("demo");
try
{
    order = order.Dispatch(id =>
    {
        inventory.Reserve(id);
        throw new TimeoutException("Confirmation lost");
    });
}
catch (TimeoutException) { /* Retry the pending event below. */ }
Check(!order.Published && inventory.Reservations == 1, "Orders / lost confirmation");
order = order.Dispatch(id => inventory.Reserve(id));
Check(order.Published && inventory.Reservations == 1, "Orders / one reservation after replay");
order.Dispatch(_ => throw new Exception("Already published"));

var investigation = new Investigation();
int collections = 0;
IEnumerable<Signal> Collect()
{
    collections++;
    return [
        new("payments", 504, "demo"),
        new("edge", 499, "demo", 504),
        new("catalog", 200, null),
        new("edge", 499, "other", 504),
        new("edge", 499, "demo", 503),
        new("payments", 504, null),
        new("edge", 499, null, 504)
    ];
}

try { investigation.Run(Collect, () => throw new TimeoutException()); }
catch (TimeoutException) { /* Simulated analysis failure. */ }
Check(investigation.Report is null, "IncidentOps / no partial report");
investigation.Run(Collect, () => { });
Check(collections == 1, "IncidentOps / reuse evidence on retry");
Check(investigation.Report is [{ Timeout.TraceId: "demo", Cancellation.TraceId: "demo" }],
    "IncidentOps / correlate 504 and 499 by trace");
investigation.Run(Collect, () => throw new Exception("Already complete"));
Check(collections == 1, "IncidentOps / ignore a completed request");
var empty = new Investigation();
empty.Run(() => [], () => { });
Check(empty.Report is [], "IncidentOps / no evidence, no finding");

var sent = Offers.Apply(Delivery.Ready, Event.Send);
var unknown = Offers.Apply(sent, Event.Timeout);
Check(Offers.Apply(unknown, Event.Send) == Delivery.Review, "Offers / hold ambiguous send");
Check(Offers.Apply(unknown, Event.VerifiedMissing) == Delivery.Ready, "Offers / reviewed retry");
Check(Offers.Apply(unknown, Event.Receipt) == Delivery.Confirmed, "Offers / late receipt");

Passage[] docs = [new("A", "Distributed tracing", null), new("B", "SQL", null)];
Check(Search.Find(docs, "TRACING").Single().Source == "A", "Search / keyword fallback");
docs[1] = docs[1] with { Similarity = 0.8 };
Check(Search.Find(docs, "SQL").Single().Source == "B", "Search / merge duplicate hits");
Check(Search.Find(docs, "database").Single().Source == "B", "Search / semantic match");

var desk = new Pickup([1, 2, 3]);
Check(!desk.Release("a", 1, 99) && desk.Release("b", 1, 2), "Pickup / reject whole invalid batch");
Check(desk.Release("b", 2, 1) && !desk.Release("b", 3), "Pickup / exact retries only");
int winners = 0;
Parallel.For(0, 16, i => { if (desk.Release($"operator-{i}", 3)) Interlocked.Increment(ref winners); });
Check(winners == 1, "Pickup / one successful operator");

var clip = new Clip("source", "portrait", "en", "logo");
Check(Video.Plan(clip, clip with { Overlay = null }).Count() == 0, "Video / restore base");
Check(Video.Plan(clip, clip with { Overlay = "new" }).SequenceEqual(["overlay"]), "Video / reuse base");
Check(Video.Plan(clip, clip with { Crop = "wide" }).SequenceEqual(["frame", "base", "overlay"]),
    "Video / invalidate dependent stages");

Console.WriteLine($"{checks} checks passed.");
