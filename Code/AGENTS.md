# AGENTS.md

## Project overview

Kingdee K3Cloud (金蝶云星空) V9.1 ERP secondary development. Developer code: **ABUK**.

This is NOT a standard .NET project — it is a plugin for the Kingdee ERP platform, authored and built through the Kingdee Cosmic IDE (not regular Visual Studio or `dotnet build`).

## Architecture

```
欧华二开项目0501/                  ← K3Cloud dev workspace root
├── 欧华二开项目0501.kdsln         ← Kingdee IDE solution file (open this)
├── KD-Composite-Package.pkgdef    ← composite package: Code + DataModel + DataModel_1
├── Code/
│   └── ABUK.K3Cloud.Cas.BusinessPlugIn/  ← C# business plugin (the only code project)
│       └── *.cs files go here
├── DataModel/                     ← metadata model (meta.pkgdef)
├── DataModel_1/                   ← additional metadata model (财务会计.pkgdef)
└── K3Cloud/BIN/                   ← Kingdee platform assemblies + debug output target
```

The composite package (`KD-Composite-Package.pkgdef`) defines 3 children:
- **Code assembly**: `Code\app.pkgdef` → `ABUK.K3Cloud.Cas.BusinessPlugIn.dll`
- **DataModel**: `DataModel\meta.pkgdef`
- **DataModel_1 (财务会计)**: `DataModel_1\财务会计.pkgdef`

## Build / develop

- **Open solution**: `欧华二开项目0501.kdsln` in Kingdee Cosmic IDE
- **Build**: Use the IDE's "Build" or "CompileAndPackage" command — this compiles `.csproj` and packages everything
- **Output**: Debug build copies the DLL to `..\..\K3Cloud\BIN` (i.e. `K3Cloud/BIN/`) for hot-reload into the K3Cloud runtime
- **No `dotnet build` / `msbuild`**: The IDE manages the build pipeline; do not invoke MSBuild manually
- **.NET Framework 4.8**, `AnyCPU`

## Kingdee plugin development

- Framework references (`Kingdee.BOS.*`, `Kingdee.K3.*`) are located at `K3Cloud/BIN/`
- Common plugin base classes and APIs: `Kingdee.BOS.Core.DynamicForm.PlugIn.AbstractDynamicFormPlugIn`, etc.
- Use the **kingdee-sdk-generator** skill for generating plugin code when asked to create 表单插件, 操作插件, or 调度任务

## Source control

- SVN (not Git) at `https://src2.open.kingdee.com/svn/ISVABUK2026050114744`
- No git commands in this repo — use SVN for version control

## Key files

| File | Purpose |
|------|---------|
| `欧华二开项目0501.kdsln` | Kingdee IDE solution (entry point) |
| `KD-Composite-Package.pkgdef` | Top-level composite package definition |
| `Code/app.pkgdef` | Assembly package definition, references the `.csproj` |
| `Code/app.sln` | Visual Studio solution (used by IDE, not for manual build) |
| `CloudAppConfig.xml` | K3Cloud deployment config (SQL updates, checks, etc.) |
| `DevEnvment.xml` | Dev environment config (K3Cloud path, IIS, port) |
