# Windows'un kendi Türkçe sesiyle (Tolga) metni wav dosyasına okur. İnternet gerekmez.
param([string]$Metin, [string]$Cikti, [double]$Hiz = 1.0, [double]$Perde = 1.0)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
[void][Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media, ContentType = WindowsRuntime]
[void][Windows.Storage.Streams.DataReader, Windows.Storage.Streams, ContentType = WindowsRuntime]
$gen = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
function Wait-Op($op, $tip) { $t = $gen.MakeGenericMethod($tip).Invoke($null, @($op)); $t.Wait(); $t.Result }
$s = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$s.Voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object Language -eq 'tr-TR' | Select-Object -First 1
$s.Options.SpeakingRate = $Hiz; $s.Options.AudioPitch = $Perde
$a = Wait-Op ($s.SynthesizeTextToStreamAsync([IO.File]::ReadAllText($Metin))) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
$r = New-Object Windows.Storage.Streams.DataReader($a.GetInputStreamAt(0)); [void](Wait-Op ($r.LoadAsync([uint32]$a.Size)) ([uint32]))
$b = New-Object byte[] ([int]$a.Size); $r.ReadBytes($b); [IO.File]::WriteAllBytes($Cikti, $b); "$($s.Voice.DisplayName) $($b.Length)"
