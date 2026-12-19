param(
    [Parameter(Mandatory = $true)][string]$PrinterName,
    [Parameter(Mandatory = $true)][string]$FilePath
)

$ErrorActionPreference = 'Stop'

Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;

public static class RawPrinter
{
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    public class DOC_INFO_1
    {
        [MarshalAs(UnmanagedType.LPWStr)] public string pDocName;
        [MarshalAs(UnmanagedType.LPWStr)] public string pOutputFile;
        [MarshalAs(UnmanagedType.LPWStr)] public string pDatatype;
    }

    [DllImport("winspool.drv", EntryPoint = "OpenPrinterW", SetLastError = true, CharSet = CharSet.Unicode)]
    public static extern bool OpenPrinter(string pPrinterName, out IntPtr phPrinter, IntPtr pDefault);

    [DllImport("winspool.drv", SetLastError = true)]
    public static extern bool ClosePrinter(IntPtr hPrinter);

    [DllImport("winspool.drv", EntryPoint = "StartDocPrinterW", SetLastError = true, CharSet = CharSet.Unicode)]
    public static extern int StartDocPrinter(IntPtr hPrinter, int level, [In] DOC_INFO_1 pDocInfo);

    [DllImport("winspool.drv", SetLastError = true)]
    public static extern bool EndDocPrinter(IntPtr hPrinter);

    [DllImport("winspool.drv", SetLastError = true)]
    public static extern bool AbortPrinter(IntPtr hPrinter);

    [DllImport("winspool.drv", SetLastError = true)]
    public static extern bool WritePrinter(IntPtr hPrinter, byte[] pBytes, int dwCount, out int dwWritten);
}
'@

if (-not (Test-Path -LiteralPath $FilePath -PathType Leaf)) {
    throw "Arquivo temporário de impressão não encontrado."
}

[byte[]]$data = [System.IO.File]::ReadAllBytes($FilePath)
if ($data.Length -eq 0) { throw "O conteúdo de impressão está vazio." }

$handle = [IntPtr]::Zero
$documentStarted = $false
try {
    if (-not [RawPrinter]::OpenPrinter($PrinterName, [ref]$handle, [IntPtr]::Zero)) {
        throw "Não foi possível abrir a fila da impressora. Código: $([Runtime.InteropServices.Marshal]::GetLastWin32Error())"
    }

    $doc = [RawPrinter+DOC_INFO_1]::new()
    $doc.pDocName = "Comanda Sanja ESC/POS"
    $doc.pOutputFile = $null
    $doc.pDatatype = "RAW"

    $jobId = [RawPrinter]::StartDocPrinter($handle, 1, $doc)
    if ($jobId -eq 0) {
        throw "O Windows não aceitou o trabalho RAW. Código: $([Runtime.InteropServices.Marshal]::GetLastWin32Error())"
    }
    $documentStarted = $true

    $written = 0
    if (-not [RawPrinter]::WritePrinter($handle, $data, $data.Length, [ref]$written)) {
        throw "Falha ao enviar dados ESC/POS para a fila. Código: $([Runtime.InteropServices.Marshal]::GetLastWin32Error())"
    }
    if ($written -ne $data.Length) {
        throw "A fila recebeu apenas $written de $($data.Length) bytes."
    }

    if (-not [RawPrinter]::EndDocPrinter($handle)) {
        throw "Não foi possível finalizar o trabalho de impressão."
    }
    $documentStarted = $false
    Write-Output "RAW_OK:$jobId"
}
catch {
    if ($documentStarted -and $handle -ne [IntPtr]::Zero) {
        [void][RawPrinter]::AbortPrinter($handle)
    }
    throw
}
finally {
    if ($handle -ne [IntPtr]::Zero) {
        [void][RawPrinter]::ClosePrinter($handle)
    }
}
