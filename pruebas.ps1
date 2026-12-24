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
foreach ($n in 'Acordario', 'Acordario Ligero') {
  "=== $n"
  $j = Start-Process pv\pluginval.exe "--strictness-level 5 --validate-in-process --verbose --timeout-ms 240000 --validate `"$vst\$n.vst3`"" -PassThru -RedirectStandardOutput "$n.txt"; $null = $j.Handle
  $k = 0
  while (!$j.HasExited -and $k -lt 300) {
    Start-Sleep 1; $k++
    if ($k -le 60) { try { $s = [Windows.Forms.SystemInformation]::VirtualScreen; $b = New-Object Drawing.Bitmap $s.Width, $s.Height; $g = [Drawing.Graphics]::FromImage($b); $g.CopyFromScreen($s.Location, [Drawing.Point]::Empty, $s.Size); $b.Save("$pwd\$n-$k.png"); $g.Dispose(); $b.Dispose() } catch { } }
  }
  if (!$j.HasExited) { $j.Kill(); "$n no termino"; $mal = 1 }
  Get-Content "$n.txt" -Tail 40; "$n, salida $($j.ExitCode)"; if ($j.ExitCode) { $mal = 1 }
}
'=== ventana del plugin'
Get-Content ventana.txt; if (!(Select-String -Path ventana.txt -Pattern 'notas al motor')) { 'la ventana no cargo'; $mal = 1 }
"resultado $mal"; exit $mal
