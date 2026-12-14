# Six backend examples in C#

Run all checks from the repository root with the .NET 10 SDK or a compatible SDK and runtime.

```sh
dotnet run --project samples
```

[Program.cs](Program.cs) runs deterministic scenarios and exits with an error on the first failed assertion. The examples use fictional data and require no running services or third-party libraries.

| Example | What to try |
| --- | --- |
| [Orders](Orders.cs) | Lose the publisher confirmation after the consumer reserves stock. Retry the same event. |
| [IncidentOps](IncidentOps.cs) | Interrupt analysis, reuse a checkpoint and pair HTTP 504 and 499 signals only when trace IDs match. |
| [Radar de Ofertas](Offers.cs) | Let a send time out. Decide whether a new send is safe after checking the destination. |
| [JobAgent AI](Search.cs) | Remove the illustrative similarity scores and run the same keyword query. |
| [Portaria](Pickup.cs) | Race multiple operators against one package, then retry a batch with a different item order. |
| [Podcast Studios](Video.cs) | Change a crop or an overlay and compare which steps run again. |

These standalone teaching examples model individual decisions. They use process memory. A restart loses state. Real applications need durable persistence, atomic transactions and coordination across workers. The ranking and rendering examples use simplified algorithms. See the [order platform](https://github.com/brunorocha-swe/Order-Processing-Platform) for a full implementation with PostgreSQL and RabbitMQ.
