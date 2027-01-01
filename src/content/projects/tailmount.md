---
title: tailmount
description: >
  Share the current directory as a volume that other machines can mount, even
  from another network. No accounts and no kernel extensions.
tags:
  - go
  - nfs
  - wireguard
pubDate: 2026-09-16
repository: https://github.com/fcsonline/tailmount
vibeCoded: true
---

`tailmount` is to [tailcat](https://github.com/tailscale/tailcat) what `sshfs`
is to `ssh`. You run it in a directory and it prints an address. Anyone who has
that address can mount the directory on macOS or Linux, even from another
network. There are no accounts to create and no kernel extensions to install.

On the machine that shares:

```bash
cd ~/project
tailmount
```

On the machine that mounts:

```bash
mkdir ~/project-share
tailmount <address> ~/project-share
```

Behind the scenes, the sharer runs a small NFS server and publishes it through a
tailcat tunnel, which brings WireGuard encryption and NAT traversal from
Tailscale. The other side opens the tunnel and uses the NFS `mount` that the
operating system already has.

The address is the only secret, so share it over a private channel. Each run
creates a new one, and stopping the process revokes the access. If you only want
people to read, `tailmount --ro` rejects every write on the sharer's side.

It is written in Go, and you can install it with:

```bash
go install github.com/fcsonline/tailmount/cmd/tailmount@latest
```

## Demo
![tailmount sharing a directory as read-only](/img/projects/tailmount/thumbnail.png)
