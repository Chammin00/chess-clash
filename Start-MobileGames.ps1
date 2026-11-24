<#
.SYNOPSIS
    Syncs the canonical mobile games workspace from Google Drive to the local SSD build runner
    and launches TypeScript checks, production web export, or Expo dev servers.
#>
[CmdletBinding()]
param(
    [Parameter()]
    [ValidateSet('Web', 'Android', 'Ios', 'ExportWeb', 'Typecheck')]
    [string]$Target = 'Web',

    [Parameter()]
    [string]$BuildRoot = 'C:\Users\chase\aether-ascent'
)

$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not $ScriptDir) { $ScriptDir = $PSScriptRoot }
Set-Location -Path $ScriptDir

if (-not (Test-Path -Path $BuildRoot)) {
    throw "Local build runner directory not found: $BuildRoot"
}

$NodeModulesPath = Join-Path -Path $BuildRoot -ChildPath 'node_modules'
if (-not (Test-Path -Path $NodeModulesPath)) {
    throw "node_modules directory not found in $BuildRoot. Install dependencies locally first."
}

$RootFiles = @('App.tsx', 'app.json', 'index.ts', 'tsconfig.json', 'package.json')
foreach ($FileName in $RootFiles) {
    $SourceFile = Join-Path -Path $ScriptDir -ChildPath $FileName
    if (Test-Path -Path $SourceFile) {
        Copy-Item -Path $SourceFile -Destination (Join-Path -Path $BuildRoot -ChildPath $FileName) -Force
    }
}

$MirrorDirs = @('assets', 'public', 'src')
foreach ($DirName in $MirrorDirs) {
    $SourceDir = Join-Path -Path $ScriptDir -ChildPath $DirName
    $TargetDir = Join-Path -Path $BuildRoot -ChildPath $DirName
    if (Test-Path -Path $SourceDir) {
        if (-not (Test-Path -Path $TargetDir)) {
            New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
        }
        & robocopy $SourceDir $TargetDir /MIR /NFL /NDL /NJH /NJS /NC /NS /NP | Out-Null
        if ($LASTEXITCODE -ge 8) {
            throw "Robocopy failed while mirroring $DirName with exit code $LASTEXITCODE"
        }
    }
}

Set-Location -Path $BuildRoot
Write-Output "Synced workspace to $BuildRoot. Running target: $Target"

switch ($Target) {
    'Typecheck' {
        & npx tsc --noEmit
        if ($LASTEXITCODE -ne 0) {
            throw "TypeScript check failed with exit code $LASTEXITCODE"
        }
    }
    'ExportWeb' {
        & npx expo export --platform web
        if ($LASTEXITCODE -ne 0) {
            throw "Expo web export failed with exit code $LASTEXITCODE"
        }
    }
    'Web' {
        & npx expo start --web
    }
    'Android' {
        & npx expo start --android
    }
    'Ios' {
        & npx expo start --ios
    }
}
