# Local-only Orca for Windows

Use the `local-only` branch for the privacy changes. The `main` branch and upstream release downloads contain stock Orca.

## Build

Use a clean build environment with Node 24, pnpm and Bun at the versions pinned by the repository, Python, Visual Studio's Desktop development with C++ workload and Windows SDK, and Rust with the Windows MSVC target. Package downloads require network access during this phase. Keep the build environment separate from the guest used for inference. See the [upstream build instructions](../../.github/CONTRIBUTING.md#local-setup).

```powershell
pnpm install --frozen-lockfile
pnpm -C mobile install --frozen-lockfile
pnpm check:changed
pnpm build:win
```

## Run offline

On Windows 11 23H2 or newer with Windows Sandbox installed, create a staging directory containing only the complete fork-built unpacked app, an offline model server with its model, a local-compatible agent CLI, and a synthetic project. Keep all required runtime libraries alongside their programs. Launch the supplied configuration from PowerShell in the repository root.

```powershell
$env:ORCA_OFFLINE_INPUT = (Resolve-Path 'D:\OrcaOfflineInput').Path
Start-Process .\docs\local-only\Orca-offline.wsb
```

The guest has networking, clipboard sharing, camera, microphone and printer redirection disabled. It sees the staging directory read-only at `C:\OfflineInput`. Copy the app and project into guest storage. Adjust the 8 GB memory allocation to suit the model. Changes in Windows Sandbox disappear when the session closes. A persistent VM with its network adapter removed can keep chats and projects on its own local virtual disk.

Run the model server and agent **inside the same guest** as Orca. For Ollama, stage its Windows binaries, libraries, model manifests and blobs. Point `OLLAMA_MODELS` at the guest's model directory, set `OLLAMA_HOST=127.0.0.1:11434` and `OLLAMA_NO_CLOUD=1`, then start `ollama serve`. Verify `ollama list` shows a local model. Start the fork-built `Orca.exe`, open the synthetic project, and launch the staged agent with its local provider and model selected. The guest has its own loopback interface.

## Privacy boundary

Startup no longer creates an analytics installation ID and clears the legacy telemetry settings block. The desktop product telemetry SDK, sender, queue and opt-out transmission were removed. Diagnostics, feedback and crash submission paths reject uploads. The fork cuts desktop update installation, agent version lookup, desktop presence reporting, cloud sign-in, desktop connector startup, plugin initialization, SSH desktop connections, mobile relay and push startup. The runtime WebSocket binds to loopback. The shared main HTTP client accepts numeric loopback HTTP(S) destinations and rejects redirects.

The fork retains upstream tooling and protocol types. Electron, shells, model clients, native code and third-party agents can make requests outside that shared HTTP client. The disconnected guest applies the same network boundary to all of them. The desktop and CLI check interfaces at launch to catch accidental use on a connected host. This targeted source review cannot establish the absence of all backdoors in Orca or its dependencies.

## Verify and update

1. Start a clean, disconnected guest with synthetic data. Check IPv4 and IPv6 routes and adapter state in the guest. Begin a network trace before opening Orca.
2. Complete a prompt using the local model. Try feedback and update operations, restart Orca, and inspect the trace. Check a process launched by Orca also cannot reach a test destination by DNS name or IP address. Record the exact candidate commit and model with the results.
3. For an upstream update, start from a clean checkout and create a review branch.

```powershell
git fetch upstream main
git switch local-only
git switch -c review/upstream-update
git merge --no-commit --no-ff upstream/main
git diff --cached --stat
```

Review the incoming source, native code, dependencies, startup hooks and network transports. Reapply the privacy changes where upstream has added or moved functionality. Build and repeat the guest tests before merging the candidate into `local-only`. Retain the [MIT license and copyright notice](../../LICENSE) when distributing copies.
