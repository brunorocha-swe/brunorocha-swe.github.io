// One instance per building. In production the transaction spans database rows.
public sealed class Pickup(IEnumerable<int> packages)
{
    private readonly HashSet<int> pending = packages.ToHashSet();
    private readonly Dictionary<string, int[]> receipts = new();

    public bool Release(string key, params int[] ids)
    {
        var batch = ids.Distinct().Order().ToArray();
        if (batch.Length == 0 || string.IsNullOrWhiteSpace(key)) return false;

        lock (pending)
        {
            if (receipts.TryGetValue(key, out var previous))
                return previous.SequenceEqual(batch);

            if (!batch.All(pending.Contains)) return false;
            pending.ExceptWith(batch);
            receipts.Add(key, batch);
            return true;
        }
    }
}
