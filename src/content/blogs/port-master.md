---
title: Port Master
description: See which processes are listening on your TCP ports, then stop or restart them without leaving VS Code.
date: 2027-01-01
tech: TypeScript
github: https://github.com/nishchay-joshi/port-master
---

You run your dev server. It says port 3000 is already in use. By what? No clue. So you google the same `netstat` command (`netstat -ano | findstr :PORT_NO`) for the 400th time, squint at a PID, kill it, and forget the command again by next week.

I got tired of that, so I made a VS Code extension for it. It lists what's on your ports, with a stop button next to each one. That's the whole pitch.

## How it works

Windows, macOS and Linux all have their own way of telling you who's using a port. So each OS gets its own scanner, and they all have to hand back the same thing:

```ts
interface PortEntry {
  port: number;
  pid?: number;
  name?: string;
  commandLine?: string;
}
```

After that, nothing else in the code cares which OS you're on. The sidebar just gets a list and draws it.

You can also restart stuff, pin the ports you care about, or hit `Kill Port…` and type a number.

## What was hard

Killing a process is easy. Killing the *right* one is the annoying part.

The list you're looking at might be a minute old. That process could be dead already, and your OS may have handed its PID to something else. Click stop, and oops, wrong victim. So Port Master scans again right before it kills anything.

Also, my first version happily put a stop button next to `lsass`, which Windows *kinda* needs to stay alive. System processes now live in their own locked group. You're welcome.

## What I'd do differently

Check the marketplace *before* building. Turns out there are at least a dozen port killers on there already. Oh well, mine has a restart button.

Still, it went from random idea to published in one evening (claude wrote most of the code), so no regrets. It's [free on the marketplace](https://marketplace.visualstudio.com/items?itemName=nishchay-joshi.port-master).

Go free your port 3000.
