$files = @{
  "WhatsApp Image 2026-07-07 at 10.29.06 AM.jpeg" = "costilla-cerdo.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.07 AM (1).jpeg" = "churrasco.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.08 AM (1).jpeg" = "bandeja-paisa.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.08 AM.jpeg" = "calentado-carne.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (1).jpeg" = "pechuga-plancha.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM.jpeg" = "cazuela-mariscos.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (2).jpeg" = "chuleta-papas.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (3).jpeg" = "carne-ambiente.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (4).jpeg" = "trucha.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (5).jpeg" = "pescado-salsa.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.15 AM (6).jpeg" = "mojarra-frita.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM.jpeg" = "lomo-cerdo.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (1).jpeg" = "bagre-salsa.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (2).jpeg" = "camarones-apanados.jpeg"
  "WhatsApp Image 2026-07-07 at 8.40.16 AM (3).jpeg" = "chorizos.jpeg"
  "WhatsApp Image 2026-07-07 at 11.07.37 AM.jpeg" = "arroz-pollo.jpeg"
  "WhatsApp Image 2026-07-07 at 11.09.01 AM.jpeg" = "calentado-casero.jpeg"
  "WhatsApp Image 2026-06-28 at 3.35.39 PM.jpeg" = "bandeja-paisa-sarten.jpeg"
  "WhatsApp Image 2026-06-28 at 3.56.05 PM.jpeg" = "tamal-valluno.jpeg"
  "WhatsApp Image 2026-06-23 at 1.39.55 PM.jpeg" = "restaurante-dia.jpeg"
  "WhatsApp Image 2026-07-04 at 1.27.58 PM (1).jpeg" = "bandeja-closeup.jpeg"
  "WhatsApp Image 2026-07-07 at 10.07.15 AM.jpeg" = "restaurante-interior.jpeg"
  "WhatsApp Image 2026-07-07 at 10.29.07 AM.jpeg" = "restaurante-noche.jpeg"
  "WhatsApp Image 2026-06-28 at 3.35.40 PM (1).jpeg" = "milanesa-papas.jpeg"
  "WhatsApp Image 2026-07-07 at 11.10.59 AM.jpeg" = "chorizos-parrilla.jpeg"
}

New-Item -ItemType Directory -Force -Path "public\imagenes"

Copy-Item "hero.jpeg" "public\imagenes\hero.jpeg" -ErrorAction SilentlyContinue
Copy-Item "Logo.png" "public\imagenes\logo.png" -ErrorAction SilentlyContinue

foreach ($key in $files.Keys) {
    $src = Join-Path "FOTOS" $key
    $dst = Join-Path "public\imagenes" $files[$key]
    if (Test-Path $src) {
        Copy-Item $src $dst
    }
}
Write-Host "Images copied successfully"
