param(
  [Parameter(Mandatory = $true)][string]$SiteUrl,
  [Parameter(Mandatory = $true)][string]$SupabaseUrl,
  [Parameter(Mandatory = $true)][string]$PublishableKey
)

$ErrorActionPreference = 'Stop'
$script:Failures = 0
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

function Write-Check([string]$Name, [bool]$Passed, [string]$Detail) {
  if ($Passed) {
    Write-Host "PASS  $Name - $Detail" -ForegroundColor Green
  } else {
    Write-Host "FAIL  $Name - $Detail" -ForegroundColor Red
    $script:Failures++
  }
}

function Get-HttpResult([string]$Url, [hashtable]$Headers = @{}) {
  try {
    $response = Invoke-WebRequest -Uri $Url -Method Get -Headers $Headers -UseBasicParsing -TimeoutSec 20
    return @{ Status = [int]$response.StatusCode; Content = [string]$response.Content; Headers = $response.Headers }
  } catch {
    $response = $_.Exception.Response
    if ($null -ne $response) {
      $status = [int]$response.StatusCode
      $content = ''
      try {
        $reader = New-Object System.IO.StreamReader($response.GetResponseStream())
        $content = $reader.ReadToEnd()
        $reader.Dispose()
      } catch {}
      return @{ Status = $status; Content = $content; Headers = $response.Headers }
    }
    return @{ Status = 0; Content = ''; Headers = @{} }
  }
}

$site = $SiteUrl.TrimEnd('/')
$supabase = $SupabaseUrl.TrimEnd('/')
$pageResults = @{}
foreach ($path in @('/', '/tracking', '/smart-care', '/mitra/login', '/api/health', '/icon.svg', '/opengraph-image', '/robots.txt', '/sitemap.xml')) {
  $result = Get-HttpResult "$site$path"
  $pageResults[$path] = $result
  Write-Check "HTTP $path" ($result.Status -eq 200) "status $($result.Status)"
}

$homeRes = $pageResults['/']
foreach ($headerName in @('Content-Security-Policy', 'X-Content-Type-Options', 'Referrer-Policy', 'X-Frame-Options')) {
  $present = $false
  if ($null -ne $homeRes.Headers) { $present = $null -ne $homeRes.Headers[$headerName] }
  Write-Check "Header $headerName" $present $(if ($present) { 'terpasang' } else { 'tidak ditemukan' })
}
foreach ($meta in @('og:title', 'og:description')) {
  $escaped = [regex]::Escape($meta)
  $present = $homeRes.Content -match "<meta[^>]+property=[`"']$escaped[`"'][^>]+content=[`"'][^`"']+[`"']|<meta[^>]+content=[`"'][^`"']+[`"'][^>]+property=[`"']$escaped[`"']"
  Write-Check "Meta $meta" $present $(if ($present) { 'tersedia' } else { 'tidak ditemukan' })
}
$sitemapHasLocalhost = $pageResults['/sitemap.xml'].Content -match 'localhost'
Write-Check 'Sitemap tanpa localhost' (-not $sitemapHasLocalhost) 'tidak berisi URL localhost'

$bookingUrl = "$supabase/rest/v1/bookings?select=id"
$booking = Get-HttpResult $bookingUrl @{ apikey = $PublishableKey; Accept = 'application/json' }
$noLeak = $booking.Status -in @(401, 403)
if ($booking.Status -eq 200) {
  try {
    if ($booking.Content.Trim() -eq '[]') {
      $noLeak = $true
    } else {
      $rows = ConvertFrom-Json -InputObject $booking.Content
      $noLeak = (@($rows).Count -eq 0)
    }
  } catch { $noLeak = $false }
}
Write-Check 'RLS bookings publik' $noLeak "status $($booking.Status); harus 0 baris atau 401/403"

$outlet = Get-HttpResult "$supabase/rest/v1/outlet_settings?select=brand_name,verification_status&id=eq.1" @{ apikey = $PublishableKey; Accept = 'application/json' }
$outletReadable = $false
if ($outlet.Status -eq 200) {
  try { $outletReadable = @((ConvertFrom-Json -InputObject $outlet.Content)).Count -gt 0 } catch {}
}
Write-Check 'RLS outlet_settings publik' $outletReadable "status $($outlet.Status); baris outlet harus terbaca"

Write-Host ''
Write-Host 'Checklist manual (belum diuji oleh skrip):' -ForegroundColor Cyan
Write-Host '[ ] Booking sungguhan dan nota WA'
Write-Host '[ ] Link /tracking#KODE pada ponsel asli, tanpa data pribadi'
Write-Host '[ ] Login non-staf ditolak dan sesi ditutup; staf dapat mengubah status'
Write-Host '[ ] Tata letak, keyboard, dan ukuran tap diuji pada ponsel asli'

if ($script:Failures -gt 0) {
  Write-Host "`n$($script:Failures) pemeriksaan gagal." -ForegroundColor Red
  exit 1
}
Write-Host "`nSemua pemeriksaan otomatis lulus." -ForegroundColor Green

