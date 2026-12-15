## livetrace v0.4.0 - 2026-12-15

This release updates the AWS SDK and includes security fixes for JSON parsing and TLS. The AWS clients no longer pull in the legacy `rustls 0.21` stack.

Source builds now require Rust 1.91.1 or later. To install with the updated lockfile, run `cargo install livetrace --version 0.4.0 --locked`.

## livetrace v0.3.0 - 2026-11-01

Requires Rust 1.85 or later. Public forwarding functions now accept reqwest 0.13 clients.

This release upgrades to OpenTelemetry protobuf 0.32 and `otlp-stdout-span-exporter 0.18.0`, requiring the patched `opentelemetry_sdk 0.32.1`. Trace display handles the new string-table reference variant.

The HTTP client now uses reqwest 0.13. HTTPS certificate verification uses the operating system trust store through `rustls-platform-verifier` instead of bundled webpki roots. Ensure the target system provides a usable CA bundle.

## livetrace v0.2.3 - 2026-04-01

This patch release refreshes the packaged lockfile used for `cargo publish` and `cargo install --locked` so it no longer references the yanked `slab 0.4.10` release.

### Fixes

* **Lockfile refresh:** Updated the packaged workspace lockfile to use `slab 0.4.12`.
* **Cleaner publish/install path:** Removes the yanked-package warning during publish verification and locked installs.

## livetrace v0.2.2 - 2026-04-01

This patch release restores `livetrace` compatibility with the current OpenTelemetry workspace and keeps the CLI release gate green on current Rust/Clippy tooling.

### Fixes

* **OpenTelemetry proto compatibility:** Updated test fixtures to include the current `Resource.entity_refs` field required by the generated proto types.
* **Release readiness:** Revalidated `fmt`, `clippy`, `test`, and `build` for the CLI against the current workspace dependency graph.

## livetrace v0.2.1 - 2025-05-18

This minor release of `livetrace` introduces a new screenshot of the `livetrace` CLI in action.

### New Features and Enhancements:

*   **README.md:**
    *   Added a new screenshot of the `livetrace` CLI in action.

## livetrace v0.2.0 - 2025-05-17

This release of `livetrace` introduces powerful new filtering and log fetching capabilities, enhances usability with improved CLI arguments and color palettes, and includes important bug fixes and code refactoring for better maintainability.

### New Features and Enhancements:

*   **CLI Options:**
    *   Added `--grep <REGEX>` to filter spans/events based on attribute values matching a Rust-compatible regex, with highlighted matches in the console.
    *   Introduced `--backtrace <DURATION>` to fetch logs from a specified duration ago in polling mode.
    *   Implemented shell completion for the `--theme` argument using `clap::ValueEnum`.
    *   Enhanced duration-based CLI arguments to accept units (e.g., `s`, `m`, `h`) for better flexibility.
*   **Color Palettes:**
    *   Introduced "red-safe" alternatives in `TABLEAU_12`, `MATERIAL_12`, and `SOLARIZED_12` palettes to avoid confusion with error indicators.

### Documentation Updates:

*   **README.md:**
    *   Added detailed examples and descriptions for new features like `--grep` and `--backtrace`.
    *   Improved shell completion instructions with escaped single quotes for compatibility.

### Code Refactoring:

*   **CLI Codebase:**
    *   Centralized default values for CLI arguments as constants for better maintainability.
    *   Refactored `cli.rs` to group related options and simplify imports.
    *   Updated `CliArgs` to use `Option<T>` for better handling of defaults and explicit CLI arguments.

### Bug Fixes:

*   **Configuration and Display:**
    *   Fixed an issue where clap default values for CLI arguments incorrectly overrode configuration profile settings.
    *   Resolved missing timestamp and status/level fields for `SpanStart` items in the timeline log.
*   **Dependency Updates:**
    *   Added `regex` crate to support the new `--grep` feature.

For a detailed list of all individual changes, bug fixes, and commits, please see the [CHANGELOG.md](https://github.com/dev7a/serverless-otlp-forwarder/blob/main/cli/livetrace/CHANGELOG.md).
