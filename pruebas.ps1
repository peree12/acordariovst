# Prueba Acordario en Windows: instala dos veces, abre el programa y abre los dos plugins con pluginval.
$mal = 0
$i = (Get-ChildItem Acordario-*-instalar.exe).FullName
1..2 | ForEach-Object { $p = Start-Process $i '/S' -Wait -PassThru; "instalador, salida $($p.ExitCode)"; if ($p.ExitCode) { $mal = 1 } }
$vst = "$env:CommonProgramFiles\VST3"
foreach ($f in "$env:ProgramFiles\Acordario\Acordario.exe", "$vst\Acordario.vst3\Contents\Resources\index.html", "$vst\Acordario Ligero.vst3") { if (!(Test-Path $f)) { "falta $f"; $mal = 1 } }
'=== programa'
$env:ACORDARIO_SHOT = "$pwd\programa.png"
$p = Start-Process "$env:ProgramFiles\Acordario\Acordario.exe" -PassThru -RedirectStandardOutput prog.txt; $null = $p.Handle
if (!$p.WaitForExit(90000)) { $p.Kill(); 'no se cerro'; $mal = 1 }
Get-Content prog.txt; if (!(Select-String -Path prog.txt -Pattern 'prueba')) { 'el programa no respondio'; $mal = 1 }
Invoke-WebRequest https://github.com/Tracktion/pluginval/releases/latest/download/pluginval_Windows.zip -OutFile pv.zip; Expand-Archive pv.zip pv
$env:ACORDARIO_LOG = "$pwd\ventana.txt"; New-Item ventana.txt | Out-Null
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
function Probar($n, $t) {
  "=== $n $t"
  $j = Start-Process pv\pluginval.exe "--strictness-level 5 --validate-in-process --verbose --timeout-ms 240000 --validate `"$vst\$n.vst3`"" -PassThru -RedirectStandardOutput "$n$t.txt"; $null = $j.Handle
  $k = 0
  while (!$j.HasExited -and $k -lt 300) {
    Start-Sleep 1; $k++
    if ($k -le 40) { try { $s = [Windows.Forms.SystemInformation]::VirtualScreen; $b = New-Object Drawing.Bitmap $s.Width, $s.Height; $g = [Drawing.Graphics]::FromImage($b); $g.CopyFromScreen($s.Location, [Drawing.Point]::Empty, $s.Size); $b.Save("$pwd\$n$t-$k.png"); $g.Dispose(); $b.Dispose() } catch { } }
  }
  if (!$j.HasExited) { $j.Kill(); "$n no termino"; $script:mal = 1 }
  Get-Content "$n$t.txt" -Tail 30; "$n $t, salida $($j.ExitCode)"; if ($j.ExitCode) { $script:mal = 1 }
}
# varias veces seguidas: la ventana tiene que cargar siempre, no solo una
$veces = 5; 1..$veces | ForEach-Object { Probar 'Acordario' "-$_" }
Probar 'Acordario Ligero' '-sin-video'
# el servidor no tiene tarjeta de video: Mesa hace OpenGL por software, solo para esta prueba
try {
  $r = Invoke-RestMethod https://api.github.com/repos/pal1000/mesa-dist-win/releases/latest; $a = $r.assets | Where-Object name -like '*release-msvc.7z' | Select-Object -First 1
  Invoke-WebRequest $a.browser_download_url -OutFile mesa.7z; 7z x mesa.7z -omesa -y | Out-Null; Copy-Item mesa\x64\*.dll pv\ -Force; $env:GALLIUM_DRIVER = 'llvmpipe'; $mesa = $true
} catch { "no se pudo traer Mesa: $_"; $mesa = $false }
if ($mesa) { Probar 'Acordario Ligero' '-con-video' }
'=== ventana del plugin'
Get-Content ventana.txt; $ok = @(Select-String -Path ventana.txt -Pattern 'notas al motor').Count; "ventana cargada $ok veces en $veces pruebas"; if ($ok -lt $veces -or (Select-String -Path ventana.txt -Pattern 'sin ventana')) { 'la ventana no cargo siempre'; $mal = 1 }
"resultado $mal"; exit $mal
