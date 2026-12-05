import * as vscode from 'vscode';

export function publishDiagnostics(
  doc: vscode.TextDocument,
  diagnostics: vscode.DiagnosticCollection,
  output: string
) {
  const DIAG_RE =
    /^(?<severity>Warning|Error): \((?<module>.+?)\) (?<code>\([CV]\d\d\)|[CV]\d\d): (?<msg>.+?)\s*$/;
  const byFile = new Map<string, vscode.Diagnostic[]>();

  for (const line of output.split(/\r?\n/)) {
    const m = DIAG_RE.exec(line);
    if (!m) {
      continue;
    }

    const groups = m.groups;
    if (!groups) {
      continue;
    }

    const severity =
      groups.severity === 'Error'
        ? vscode.DiagnosticSeverity.Error
        : vscode.DiagnosticSeverity.Warning;
    const element = /\bElement\s+(\S+)/i.exec(groups.msg)?.[1];
    const range = locate(doc, element ?? groups.module);
    const d = new vscode.Diagnostic(range, groups.msg, severity);
    d.code = groups.code.replace(/[()]/g, '');
    d.source = 'gsn2x';
    byFile.set(doc.uri.toString(), [...(byFile.get(doc.uri.toString()) ?? []), d]);
  }

  diagnostics.set(doc.uri, byFile.get(doc.uri.toString()) ?? []);
}

function locate(doc: vscode.TextDocument, module: string): vscode.Range {
  for (let lineNumber = 0; lineNumber < doc.lineCount; lineNumber++) {
    const line = doc.lineAt(lineNumber);
    const column = line.text.indexOf(module);
    if (column >= 0) {
      return new vscode.Range(lineNumber, column, lineNumber, column + module.length);
    }
  }
  return new vscode.Range(0, 0, 0, 0);
}
