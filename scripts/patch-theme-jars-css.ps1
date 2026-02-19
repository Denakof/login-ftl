Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$repoRoot = Split-Path -Parent $PSScriptRoot
$sourceCss = Join-Path $repoRoot "src\login\login.css"

$jarPaths = @(
    (Join-Path $repoRoot "dist_keycloak\keycloak-theme-for-kc-22-to-25.jar"),
    (Join-Path $repoRoot "dist_keycloak\keycloak-theme-for-kc-all-other-versions.jar")
)

$entryPath = "theme/login/login/resources/css/login.css"

function Update-ZipEntry {
    param(
        [Parameter(Mandatory = $true)][string]$ZipPath,
        [Parameter(Mandatory = $true)][string]$EntryPath,
        [Parameter(Mandatory = $true)][string]$SourceFile
    )

    if (-not (Test-Path -LiteralPath $ZipPath)) {
        throw "Jar file not found: $ZipPath"
    }

    if (-not (Test-Path -LiteralPath $SourceFile)) {
        throw "Source file not found: $SourceFile"
    }

    $fileStream = [System.IO.File]::Open($ZipPath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::ReadWrite)
    try {
        $zip = New-Object System.IO.Compression.ZipArchive($fileStream, [System.IO.Compression.ZipArchiveMode]::Update, $false)
        try {
            $existing = $zip.GetEntry($EntryPath)
            if ($null -ne $existing) {
                $existing.Delete()
            }

            $entry = $zip.CreateEntry($EntryPath, [System.IO.Compression.CompressionLevel]::Optimal)
            $entryStream = $entry.Open()
            try {
                $sourceStream = [System.IO.File]::OpenRead($SourceFile)
                try {
                    $sourceStream.CopyTo($entryStream)
                }
                finally {
                    $sourceStream.Dispose()
                }
            }
            finally {
                $entryStream.Dispose()
            }
        }
        finally {
            $zip.Dispose()
        }
    }
    finally {
        $fileStream.Dispose()
    }
}

foreach ($jarPath in $jarPaths) {
    Update-ZipEntry -ZipPath $jarPath -EntryPath $entryPath -SourceFile $sourceCss
    Write-Host "Patched $entryPath in $jarPath"
}
