public sealed record Clip(string Input, string Crop, string Captions, string? Overlay);

public static class Video
{
    // A new overlay can be applied to the existing base export.
    // Removing it returns the original base and requires no render.
    public static IEnumerable<string> Plan(Clip cached, Clip requested)
    {
        bool extract = cached.Input != requested.Input;
        bool frame = extract || cached.Crop != requested.Crop;
        bool render = frame || cached.Captions != requested.Captions;
        if (extract) yield return "extract";
        if (frame) yield return "frame";
        if (render) yield return "base";
        if (requested.Overlay != null && (render || cached.Overlay != requested.Overlay))
            yield return "overlay";
    }
}
