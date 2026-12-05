# GSN Preview for VS Code

A VS Code extension that provides live preview of GSN (Goal Structuring Notation) YAML files using the `gsn2x` tool. This extension allows you to visualize and navigate GSN diagrams directly within VS Code.

## Features

### Core Functionality

- **Live Preview**: Automatically generates and displays SVG diagrams from GSN YAML files using `gsn2x`
- **Interactive Navigation**: Click on links in diagrams to navigate between related GSN elements
- **Navigation History**: Use back/forward buttons to navigate through diagram history
- **Zoom Controls**: Zoom in/out and reset zoom with mouse wheel or keyboard shortcuts (Ctrl+Scroll, Ctrl+/-, Ctrl+0)

### Additional Views

- **Statistics**: View generated statistics about the GSN model
- **Evidence**: Display evidence files associated with the GSN model
- **Complete View**: Access the complete diagram view (if generated)
- **Architecture View**: View the architecture diagram (if generated)

## Requirements

- **VS Code**: Version 1.116.0 or higher

### Installing gsn2x

If `gsn2x` is not installed or available on your `PATH`, the extension can download it for you.

Download the appropriate version for your platform from the [gsn2x releases](https://github.com/gsn2x/gsn2x/releases).

## Extension Settings

This extension contributes the following settings:

- `gsn2xPreview.gsn2xPath`: Path to the `gsn2x` executable (default: `gsn2x`). Set a full path if the executable is not on your `PATH`.
- `gsn2xPreview.wordWrap`: Maximum width for diagram text, in characters (default: `15`).
- `gsn2xPreview.additionalCommandLineParameters`: Extra arguments passed to `gsn2x` (default: empty). Separate arguments with spaces and quote values containing spaces.
- `gsn2xPreview.useNightlyBuilds`: Use the latest nightly build instead of the stable release when downloading or checking for updates (default: `false`).

## Usage

1. Open a GSN YAML file in VS Code
2. Use the Command Palette (`Ctrl+Shift+P`) and select **gsn2x: Preview file**
3. The diagram will be generated and displayed in a side panel
4. Click on elements to navigate to linked diagrams
5. Use **Export SVG** at the top right of the preview, or the preview title-bar command, to save the generated SVG next to the input YAML file
6. Use the buttons at the bottom to view statistics, evidence, or additional diagram views

### Keyboard Shortcuts

- `Ctrl+Scroll`: Zoom in/out
- `Ctrl++`: Zoom in
- `Ctrl+-`: Zoom out
- `Ctrl+0`: Reset zoom

## Revision History

### 0.3.0

- Export SVG files next to their source YAML files from the preview or its title bar.
- Pass additional command-line parameters to `gsn2x`.
- Show `gsn2x` diagnostics in the editor and provide quick fixes.
- Update dependencies and address security vulnerabilities.

### 0.2.3

- Fix previewing YAML files in workspace subdirectories.
- Update dependencies and security fixes.

### 0.2.2

- Security and dependency updates.

### 0.2.1

- Update the README.

### 0.2.0

- Auto-installing of gsn2x
- Better visualization and rendering

### 0.1.0

Initial release with core GSN preview functionality:

- Basic SVG diagram rendering
- Link navigation
- Zoom controls
- Statistics and evidence viewing
- Complete and architecture view support
- Custom markdown renderer with nested list support

## Working with Markdown

You can author your README using Visual Studio Code. Here are some useful editor keyboard shortcuts:

- Split the editor (`Cmd+\` on macOS or `Ctrl+\` on Windows and Linux).
- Toggle preview (`Shift+Cmd+V` on macOS or `Shift+Ctrl+V` on Windows and Linux).
- Press `Ctrl+Space` (Windows, Linux, macOS) to see a list of Markdown snippets.
