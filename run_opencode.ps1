# run_opencode.ps1
# This script is a workaround for the Bun crash on Windows.
# It renames .env temporarily so opencode can start without crashing.

if (Test-Path ".env") {
    Write-Host "Temporarily renaming .env to .env.bak..." -ForegroundColor Cyan
    Rename-Item ".env" ".env.bak"
    
    # Run opencode with any arguments passed to this script
    opencode $args
    
    Write-Host "Restoring .env..." -ForegroundColor Cyan
    Rename-Item ".env.bak" ".env"
} else {
    # If .env doesn't exist, just run normally
    opencode $args
}
