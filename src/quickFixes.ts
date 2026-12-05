import * as vscode from 'vscode';

class GsnQuickFixProvider implements vscode.CodeActionProvider {
  async provideCodeActions(
    doc: vscode.TextDocument,
    _range: vscode.Range,
    context: vscode.CodeActionContext
  ): Promise<vscode.CodeAction[]> {
    const actions: vscode.CodeAction[] = [];

    for (const d of context.diagnostics) {
      if (d.source !== 'gsn2x') { continue; }

      switch (d.code) {
        case 'V01':   // hypothetical: reference to unknown element
          actions.push(...await this.fixUnknownReference(doc, d));
          break;
        case 'C05':   // hypothetical: something to delete
          actions.push(this.removeLine(doc, d));
          break;
      }
    }
    return actions;
  }

  private async fixUnknownReference(
    _doc: vscode.TextDocument,
    _diagnostic: vscode.Diagnostic
  ): Promise<vscode.CodeAction[]> {
    return [];
  }

  private removeLine(
    _doc: vscode.TextDocument,
    _diagnostic: vscode.Diagnostic
  ): vscode.CodeAction {
    const action = new vscode.CodeAction(
      'Remove diagnostic line',
      vscode.CodeActionKind.QuickFix
    );
    action.diagnostics = [_diagnostic];
    return action;
  }
}