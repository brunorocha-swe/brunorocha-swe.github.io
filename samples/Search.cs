public sealed record Passage(string Source, string Text, double? Similarity);

public static class Search
{
    // Merge two ranked lists without comparing incompatible raw score scales.
    public static IEnumerable<Passage> Find(IEnumerable<Passage> passages, string query)
    {
        if (string.IsNullOrWhiteSpace(query)) return [];
        var items = passages.ToArray();
        var keywords = items.Where(p => p.Text.Contains(query, StringComparison.OrdinalIgnoreCase));
        var vectors = items.Where(p => p.Similarity > 0).OrderByDescending(p => p.Similarity);

        static IEnumerable<(Passage Item, double Score)> Rank(IEnumerable<Passage> list) =>
            list.Select((item, index) => (item, 1.0 / (61 + index)));

        return Rank(keywords).Concat(Rank(vectors))
            .GroupBy(hit => hit.Item)
            .OrderByDescending(group => group.Sum(hit => hit.Score))
            .ThenBy(group => group.Key.Source, StringComparer.Ordinal)
            .Select(group => group.Key);
    }
}
