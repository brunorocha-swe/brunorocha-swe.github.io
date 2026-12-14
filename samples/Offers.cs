public enum Delivery { Ready, Sending, Review, Confirmed }
public enum Event { Send, Receipt, Timeout, VerifiedMissing }

public static class Offers
{
    public static Delivery Apply(Delivery current, Event action) => (current, action) switch
    {
        (Delivery.Ready, Event.Send) => Delivery.Sending,
        (Delivery.Sending, Event.Timeout) => Delivery.Review,
        (Delivery.Sending or Delivery.Review, Event.Receipt) => Delivery.Confirmed,
        (Delivery.Review, Event.VerifiedMissing) => Delivery.Ready,
        _ => current // In particular, Send cannot retry a delivery awaiting review.
    };
}
