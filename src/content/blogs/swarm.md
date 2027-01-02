---
title: Swarm
description: A load testing tool that hits your API with messy, realistic traffic and tells you the truth about it.
date: 2027-01-02
tech: Python, asyncio, aiohttp, Pydantic
github: https://github.com/nishchay-joshi/swarm
---

Your API works great. Then someone posts a link, everyone shows up at once, and you find out what "works" really meant.

I wanted to find out before that happens, so I built Swarm. You describe the traffic in a YAML file (spikes, bursts, ramps, random arrivals), point it at an API you're allowed to hammer, and it shows you how things went.

Sending requests fast turned out to be the easy part. Getting numbers I could believe was the hard part.

![Swarm's results for a traffic spike, with 37 ms service time and 3.8 s response time at p99](/images/blogs/swarm.png)

## How it works

Look at p99 in that screenshot. The server took 37 ms, but the response took 3.8 seconds. Same requests, same test.

Both are true. Only 4 requests were allowed at once, so during the spike everything else stood in line. The server was quick once it got to you, but you still waited almost four seconds.

Plenty of simple load testers miss this. They send, wait, then send again, so when the server slows down, they slow down too. It's called coordinated omission, and it makes a struggling server look healthy.

So Swarm decides when every request is due up front, and starts the clock then. This is the heart of it, simplified:

```python
for segment in segments:
    area_after = area_before + segment.area
    while target < area_after:
        yield start + segment.time_at(target - area_before)
        target += 1.0 if uniform else rng.expovariate(1.0)
    area_before = area_after
    start += segment.duration_s
```

Any traffic pattern is just a line on a graph, and the area under it is how many requests should have gone out by now. Step by 1 and traffic is perfectly even. Step by a random amount and you get a Poisson process, which is how independent users actually show up.

It can also limit request rates, inject fake failures, simulate users who wait for each reply, and export charts.

## What was hard

Measuring the lag caused the lag. Once a second, Swarm works out that second's percentiles. The library I used took about 8 ms, and it all runs on one event loop, so everything froze for 8 ms.

My tool was adding latency, measuring it, and blaming the server. I replaced the library with a small histogram that only stores the buckets it uses, and the freeze was gone.

Then there was Windows. Its timers tick every 15.6 ms by default, so a "steady" 500 requests per second left in clumps of about eight.

You can ask for 1 ms timers, but Windows 11 can ignore you if it thinks your window is hidden. There's a second setting that says "no, really". With both, a typical 3 ms sleep went from 13 ms late to 0.9 ms.

## Results

I ran it against local copies of four real APIs: my own finance-tracking app and three open-source ones. Flat out, they managed between about 125 and 1,400 requests per second.

They don't slow down gently, they fall off a cliff. My app's typical response took 13 ms at 100 requests per second, and 1,356 ms at about 206.

For the open-source ones, I also compared the writes Swarm counted with what each server had saved. They matched exactly, which felt good after all that.

## What I'd do differently

Test on Windows from day one. I develop on it, but left it until late, and the first run turned up three failing tests and the timer mess.

Swarm still has limits. It runs on one CPU core, so it tops out around 3,000 requests per second on my PC, and every request to an endpoint is identical for now.

The code is [on GitHub](https://github.com/nishchay-joshi/swarm), and so are [all the numbers](https://github.com/nishchay-joshi/swarm/blob/main/docs/case-studies.md). Try it on your own API and tell me what breaks.
