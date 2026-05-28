<#
.SYNOPSIS
    Cross-Computer Settings Sync Script for VS Code and Antigravity App.
.DESCRIPTION
    This script synchronizes local configurations (VS Code user settings & Antigravity App project configurations)
    with this project repository, facilitating seamless development environment migration across computers.
.PARAMETER Action
    Can be 'push', 'pull', 'link', 'status', or 'help'.
#>

Param (
    [ValidateSet("push", "pull", "link", "status", "help")]
    [string]$Action = "help"
)

# Paths configuration
$localSettingsPath = "$env:APPDATA\Code\User\settings.json"
$projectSettingsPath = "$PSScriptRoot\vscode-settings.json"

$antigravityConfigName = "6f2fd5fd-aa88-4201-a39b-50547cd2abd3.json"
$localAntigravityPath = "$env:USERPROFILE\.gemini\config\projects\$antigravityConfigName"
$projectAntigravityPath = "$PSScriptRoot\antigravity-settings.json"

# Ensure local VS Code settings folder exists
$localSettingsDir = [System.IO.Path]::GetDirectoryName($localSettingsPath)
if (!(Test-Path -Path $localSettingsDir)) {
    New-Item -ItemType Directory -Path $localSettingsDir -Force | Out-Null
}

function Show-Help {
    Write-Host "==========================================================" -ForegroundColor Cyan
    Write-Host "      VS Code & Antigravity Cross-Computer Sync Script" -ForegroundColor Cyan
    Write-Host "==========================================================" -ForegroundColor Cyan
    Write-Host "Usage: .\sync-config.ps1 -Action <action>" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Actions:" -ForegroundColor White
    Write-Host "  push   - Copy LOCAL configs to PROJECT (Prepare to commit to Git)" -ForegroundColor Green
    Write-Host "  pull   - Apply PROJECT configs to LOCAL machine (With smart path auto-adaptation)" -ForegroundColor Green
    Write-Host "  link   - [VS Code Only] Create a Symlink between local and project VS Code files" -ForegroundColor Green
    Write-Host "  status - Check current synchronization status of configs" -ForegroundColor Green
    Write-Host "  help   - Show this help menu" -ForegroundColor Green
    Write-Host "==========================================================" -ForegroundColor Cyan
}

function Backup-LocalSettings {
    $timestamp = (Get-Date).ToString("yyyyMMdd_HHmmss")
    
    if (Test-Path -Path $localSettingsPath) {
        $backupPath = "$localSettingsPath.$timestamp.bak"
        Copy-Item -Path $localSettingsPath -Destination $backupPath -Force
        Write-Host "[BACKUP] Local VS Code settings backed up to: $backupPath" -ForegroundColor Gray
    }
    
    if (Test-Path -Path $localAntigravityPath) {
        $backupPath = "$localAntigravityPath.$timestamp.bak"
        Copy-Item -Path $localAntigravityPath -Destination $backupPath -Force
        Write-Host "[BACKUP] Local Antigravity settings backed up to: $backupPath" -ForegroundColor Gray
    }
}

function Check-Status {
    Write-Host "--- Synchronization Status ---" -ForegroundColor Cyan
    Write-Host "VS Code paths:" -ForegroundColor Gray
    Write-Host "  Local:   $localSettingsPath" -ForegroundColor White
    Write-Host "  Project: $projectSettingsPath" -ForegroundColor White
    Write-Host "Antigravity paths:" -ForegroundColor Gray
    Write-Host "  Local:   $localAntigravityPath" -ForegroundColor White
    Write-Host "  Project: $projectAntigravityPath" -ForegroundColor White
    Write-Host ""
    
    $localExists = Test-Path -Path $localSettingsPath
    $projectExists = Test-Path -Path $projectSettingsPath
    $localAgExists = Test-Path -Path $localAntigravityPath
    $projectAgExists = Test-Path -Path $projectAntigravityPath
    
    Write-Host "[VS Code User Settings]" -ForegroundColor Yellow
    Write-Host "  Local file exists:   " -NoNewline
    if ($localExists) { Write-Host "YES" -ForegroundColor Green } else { Write-Host "NO" -ForegroundColor Red }
    Write-Host "  Project file exists: " -NoNewline
    if ($projectExists) { Write-Host "YES" -ForegroundColor Green } else { Write-Host "NO" -ForegroundColor Red }
    
    if ($localExists -and $projectExists) {
        $item = Get-Item -Path $localSettingsPath
        if ($item.Attributes -match "ReparsePoint") {
            Write-Host "  Sync Mode: Auto-Sync active (Symbolic Link created)" -ForegroundColor Green
        } else {
            $localContent = Get-Content -Path $localSettingsPath -Raw
            $projectContent = Get-Content -Path $projectSettingsPath -Raw
            if ($localContent -eq $projectContent) {
                Write-Host "  Comparison: Local and Project settings are IDENTICAL" -ForegroundColor Green
            } else {
                Write-Host "  Comparison: Local and Project settings DIFFER (Run push or pull to sync)" -ForegroundColor Yellow
            }
        }
    }
    
    Write-Host ""
    Write-Host "[Antigravity App Project Configuration]" -ForegroundColor Yellow
    Write-Host "  Local file exists:   " -NoNewline
    if ($localAgExists) { Write-Host "YES" -ForegroundColor Green } else { Write-Host "NO" -ForegroundColor Red }
    Write-Host "  Project file exists: " -NoNewline
    if ($projectAgExists) { Write-Host "YES" -ForegroundColor Green } else { Write-Host "NO" -ForegroundColor Red }
    
    if ($localAgExists -and $projectAgExists) {
        Write-Host "  Comparison: Configs present. Ready for push/pull." -ForegroundColor Green
    }
}

# Run Actions
switch ($Action) {
    "help" {
        Show-Help
    }
    "status" {
        Check-Status
    }
    "push" {
        $success = $false
        
        # VS Code Push
        if (Test-Path -Path $localSettingsPath) {
            Copy-Item -Path $localSettingsPath -Destination $projectSettingsPath -Force
            Write-Host "[SUCCESS] Synchronized local VS Code settings to project." -ForegroundColor Green
            $success = $true
        } else {
            Write-Host "[INFO] No local VS Code settings found to push." -ForegroundColor Yellow
        }
        
        # Antigravity Push
        if (Test-Path -Path $localAntigravityPath) {
            Copy-Item -Path $localAntigravityPath -Destination $projectAntigravityPath -Force
            Write-Host "[SUCCESS] Synchronized local Antigravity settings to project." -ForegroundColor Green
            $success = $true
        } else {
            Write-Host "[INFO] No local Antigravity settings found to push." -ForegroundColor Yellow
        }
        
        if ($success) {
            Write-Host "You can now commit and push the updated config files to Git!" -ForegroundColor Cyan
        }
    }
    "pull" {
        $success = $false
        
        # Backup before making changes
        Backup-LocalSettings
        
        # VS Code Pull
        if (Test-Path -Path $projectSettingsPath) {
            $isSymlink = $false
            if (Test-Path -Path $localSettingsPath) {
                $item = Get-Item -Path $localSettingsPath
                if ($item.Attributes -match "ReparsePoint") {
                    $isSymlink = $true
                }
            }
            
            if ($isSymlink) {
                Write-Host "[INFO] Local VS Code settings is already a Symlink. Auto-sync is active." -ForegroundColor Green
            } else {
                Copy-Item -Path $projectSettingsPath -Destination $localSettingsPath -Force
                Write-Host "[SUCCESS] Applied project VS Code settings to local machine." -ForegroundColor Green
                $success = $true
            }
        }
        
        # Antigravity Pull with smart path rewrite
        if (Test-Path -Path $projectAntigravityPath) {
            # Compute current project folder URI
            $rawPath = $PSScriptRoot
            $formattedPath = $rawPath -replace '\\', '/'
            if ($formattedPath -match "^([A-Za-z]):(.*)") {
                $drive = $Matches[1].ToLower()
                $rest = $Matches[2]
                $folderUri = "file:///${drive}%3A$rest"
            } else {
                $folderUri = "file://$formattedPath"
            }
            
            # Read and replace folderUri
            $configContent = Get-Content -Path $projectAntigravityPath -Raw
            $updatedContent = $configContent -replace '"folderUri":\s*"[^"]*"', "`"folderUri`": `"$folderUri`""
            
            # Ensure target directory exists
            $localAgDir = [System.IO.Path]::GetDirectoryName($localAntigravityPath)
            if (!(Test-Path -Path $localAgDir)) {
                New-Item -ItemType Directory -Path $localAgDir -Force | Out-Null
            }
            
            # Write out configuration (UTF8 BOM is best for Windows configuration parser)
            $updatedContent | Out-File -FilePath $localAntigravityPath -Encoding utf8 -Force
            
            Write-Host "[SUCCESS] Applied project Antigravity settings to local machine." -ForegroundColor Green
            Write-Host "[INFO] Auto-adapted project folder URI to: $folderUri" -ForegroundColor Cyan
            $success = $true
        }
        
        if ($success) {
            Write-Host "Synchronization completed successfully!" -ForegroundColor Green
        }
    }
    "link" {
        # VS Code Symbolic Link Setup (Only for VS Code config)
        if (!(Test-Path -Path $projectSettingsPath)) {
            Write-Host "[INFO] Project VS Code settings file not found. Creating from local settings..." -ForegroundColor Yellow
            if (Test-Path -Path $localSettingsPath) {
                Copy-Item -Path $localSettingsPath -Destination $projectSettingsPath -Force
            } else {
                "{}" | Out-File -FilePath $projectSettingsPath -Encoding utf8
            }
        }

        if (Test-Path -Path $localSettingsPath) {
            $item = Get-Item -Path $localSettingsPath
            if ($item.Attributes -match "ReparsePoint") {
                Write-Host "[INFO] VS Code Symbolic link already exists." -ForegroundColor Green
                break
            }
        }

        Write-Host "Attempting to create Symbolic Link for VS Code settings..." -ForegroundColor Cyan
        Backup-LocalSettings
        
        if (Test-Path -Path $localSettingsPath) {
            Remove-Item -Path $localSettingsPath -Force
        }

        try {
            New-Item -ItemType SymbolicLink -Path $localSettingsPath -Value $projectSettingsPath -ErrorAction Stop | Out-Null
            Write-Host "[SUCCESS] VS Code Symbolic link created successfully!" -ForegroundColor Green
        }
        catch {
            Write-Host "[FAILED] Could not create Symbolic Link." -ForegroundColor Red
            Write-Host "Reason: Insufficient privileges (requires Admin shell or Windows Developer Mode) or cross-drive link limitation." -ForegroundColor Red
            
            # Restore
            if (Test-Path -Path "$localSettingsPath.bak") {
                $latestBak = Get-ChildItem -Path "$localSettingsDir" -Filter "settings.json.*.bak" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
                if ($latestBak) {
                    Copy-Item -Path $latestBak.FullName -Destination $localSettingsPath -Force
                    Write-Host "Restored local VS Code settings." -ForegroundColor Gray
                }
            } else {
                Copy-Item -Path $projectSettingsPath -Destination $localSettingsPath -Force
            }

            Write-Host "[INFO] Please continue using manual Push / Pull action instead." -ForegroundColor Yellow
        }
    }
}
