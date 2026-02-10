# Script para copiar imágenes de multimedia a src/assets
# Ejecuta este script si tienes una carpeta multimedia con tus imágenes

Write-Host "Buscando carpeta multimedia..." -ForegroundColor Cyan

$multimediaPath = Join-Path $PSScriptRoot "multimedia"
$assetsPath = Join-Path $PSScriptRoot "src\assets"

if (-not (Test-Path $multimediaPath)) {
    Write-Host "No se encontró la carpeta 'multimedia' en la raíz del proyecto." -ForegroundColor Yellow
    Write-Host "Por favor, crea la carpeta 'multimedia' y coloca tus imágenes allí." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Estructura esperada:" -ForegroundColor Yellow
    Write-Host "  multimedia/" -ForegroundColor Gray
    Write-Host "    backgrounds/" -ForegroundColor Gray
    Write-Host "      fondo-1.jpg" -ForegroundColor Gray
    Write-Host "      fondo-2.jpg" -ForegroundColor Gray
    Write-Host "    icons/" -ForegroundColor Gray
    Write-Host "      (tus iconos .svg o .png)" -ForegroundColor Gray
    exit
}

# Crear estructura de assets si no existe
if (-not (Test-Path $assetsPath)) {
    New-Item -ItemType Directory -Path $assetsPath -Force | Out-Null
    Write-Host "Creada carpeta: src/assets" -ForegroundColor Green
}

$backgroundsPath = Join-Path $assetsPath "backgrounds"
$iconsPath = Join-Path $assetsPath "icons"

if (-not (Test-Path $backgroundsPath)) {
    New-Item -ItemType Directory -Path $backgroundsPath -Force | Out-Null
    Write-Host "Creada carpeta: src/assets/backgrounds" -ForegroundColor Green
}

if (-not (Test-Path $iconsPath)) {
    New-Item -ItemType Directory -Path $iconsPath -Force | Out-Null
    Write-Host "Creada carpeta: src/assets/icons" -ForegroundColor Green
}

# Copiar fondos
$multimediaBackgrounds = Join-Path $multimediaPath "backgrounds"
if (Test-Path $multimediaBackgrounds) {
    $backgroundFiles = Get-ChildItem -Path $multimediaBackgrounds -File
    foreach ($file in $backgroundFiles) {
        $destPath = Join-Path $backgroundsPath $file.Name
        Copy-Item -Path $file.FullName -Destination $destPath -Force
        Write-Host "Copiado: $($file.Name) -> src/assets/backgrounds/" -ForegroundColor Green
    }
} else {
    Write-Host "No se encontró carpeta multimedia/backgrounds" -ForegroundColor Yellow
}

# Copiar iconos
$multimediaIcons = Join-Path $multimediaPath "icons"
if (Test-Path $multimediaIcons) {
    $iconFiles = Get-ChildItem -Path $multimediaIcons -File
    foreach ($file in $iconFiles) {
        $destPath = Join-Path $iconsPath $file.Name
        Copy-Item -Path $file.FullName -Destination $destPath -Force
        Write-Host "Copiado: $($file.Name) -> src/assets/icons/" -ForegroundColor Green
    }
} else {
    Write-Host "No se encontró carpeta multimedia/icons" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Proceso completado!" -ForegroundColor Green
Write-Host "Revisa src/assets/ para verificar que las imágenes se copiaron correctamente." -ForegroundColor Cyan
