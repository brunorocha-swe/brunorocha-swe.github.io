// Model the commit and delivery boundaries with immutable snapshots.
// A real service must persist both state and message in the same DB transaction.
public sealed record Order(string Id, bool Published = false)
{
    public string EventId => $"created/{Id}";

    public Order Dispatch(Action<string> publish)
    {
        if (Published) return this;
        publish(EventId); // A lost confirmation leaves the original snapshot pending.
        return this with { Published = true };
    }
}

public sealed class Inventory
{
    private readonly HashSet<string> inbox = new();
    public int Reservations => inbox.Count;

    public bool Reserve(string eventId)
    {
        lock (inbox)
        {
            // In this model, the inbox entry itself is the reservation.
            return inbox.Add(eventId);
        }
    }
}
