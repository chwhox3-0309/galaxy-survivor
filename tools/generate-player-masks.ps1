Add-Type -AssemblyName System.Drawing
$source = [System.Drawing.Bitmap]::new((Join-Path (Get-Location) 'assets\combat-player-v3.png'))
$body = [System.Drawing.Bitmap]::new($source.Width,$source.Height,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$engine = [System.Drawing.Bitmap]::new($source.Width,$source.Height,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
for ($y=0;$y -lt $source.Height;$y++) { for ($x=0;$x -lt $source.Width;$x++) { $p=$source.GetPixel($x,$y); if ($p.A -lt 32) { continue }; $max=[Math]::Max($p.R,[Math]::Max($p.G,$p.B)); $min=[Math]::Min($p.R,[Math]::Min($p.G,$p.B)); $flame=($y -gt $source.Height*.70 -and (($x -gt $source.Width*.29 -and $x -lt $source.Width*.46) -or ($x -gt $source.Width*.54 -and $x -lt $source.Width*.71)) -and $p.R -gt 140 -and $p.R -gt $p.B*1.3); if ($flame) { $engine.SetPixel($x,$y,[System.Drawing.Color]::FromArgb($p.A,255,255,255)) } elseif ($p.R -gt 145 -and $p.G -gt 145 -and $p.B -gt 145 -and ($max-$min) -lt 55) { $body.SetPixel($x,$y,[System.Drawing.Color]::FromArgb($p.A,255,255,255)) } } }
$body.Save((Join-Path (Get-Location) 'assets\player-body-mask.png'),[System.Drawing.Imaging.ImageFormat]::Png)
$engine.Save((Join-Path (Get-Location) 'assets\player-engine-mask.png'),[System.Drawing.Imaging.ImageFormat]::Png)
$source.Dispose();$body.Dispose();$engine.Dispose()
