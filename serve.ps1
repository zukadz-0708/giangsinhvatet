# Static HTTP Server for d:\webtet (PowerShell 5.1, zero external dependencies)
$port = 8765
$root = $PSScriptRoot
if (-not $root) { $root = (Get-Location).Path }
$rootFull = [System.IO.Path]::GetFullPath($root)

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.svg'  = 'image/svg+xml; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.ico'  = 'image/x-icon'
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$listener.Start()
Write-Host "Listening on http://127.0.0.1:$port/ (root: $rootFull)"

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $requestLine = $reader.ReadLine()
      if (-not [string]::IsNullOrEmpty($requestLine)) {
        # Consume remaining request headers
        while ($true) {
          $line = $reader.ReadLine()
          if ([string]::IsNullOrEmpty($line)) { break }
        }

        $parts = $requestLine.Split(' ')
        $rawPath = if ($parts.Length -ge 2) { $parts[1] } else { '/' }
        $cleanPath = ($rawPath -split '\?')[0]
        $cleanPath = [System.Uri]::UnescapeDataString($cleanPath).TrimStart('/')
        if ([string]::IsNullOrEmpty($cleanPath)) { $cleanPath = 'index.html' }

        $relativePath = $cleanPath.Replace('/', '\')
        $targetPath = [System.IO.Path]::GetFullPath((Join-Path $rootFull $relativePath))

        if ($targetPath.StartsWith($rootFull, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $targetPath -PathType Leaf)) {
          $ext = [System.IO.Path]::GetExtension($targetPath).ToLowerInvariant()
          $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
          $bytes = [System.IO.File]::ReadAllBytes($targetPath)
          $header = "HTTP/1.1 200 OK`r`nContent-Type: $contentType`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          $stream.Write($bytes, 0, $bytes.Length)
        } else {
          $body = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
          $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
          $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
          $stream.Write($headerBytes, 0, $headerBytes.Length)
          $stream.Write($body, 0, $body.Length)
        }
        $stream.Flush()
      }
    } catch {
      # Ignore transient client socket errors
    } finally {
      $client.Close()
    }
  }
} finally {
  $listener.Stop()
}
