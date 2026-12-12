# benchmarks

Measurement senders for the [smplmark.org](https://smplmark.org) cron-skew benchmark: how late
scheduled jobs actually fire on different platforms.

| Path | Sender |
|------|--------|
| [`.github/workflows/cron-skew.yml`](.github/workflows/cron-skew.yml) | GitHub Actions scheduled workflow (subject `github-actions`); the schedule is currently disabled |
| [`cloudflare-worker/`](cloudflare-worker/) | Cloudflare Worker with a Cron Trigger (subject `cloudflare-workers`) |

These benchmarks were built while developing [smplkit](https://github.com/smplkit) Jobs, part of an
open-source, self-hosted suite of application infrastructure (Config, Flags, Logging, Audit and Jobs)
with Postgres as the only dependency.

## License

Licensed under the [MIT License](LICENSE).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributors sign a CLA the first time they open a pull
request. Please report security issues privately, as described in
[SECURITY.md](https://github.com/smplkit/.github/blob/main/SECURITY.md).
