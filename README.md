<img src="https://developers.google.com/static/blockly/images/logos/built-with-blockly-badge-white.png" alt="Built with Blockly - Stem Stacks" height="40" />

# StemStacks & StemCubes

# Build, Prototype, and Control with StemStacks & StemCubes.

StemStacks is a visual, web-based coding environment that lets you drag-and-drop blocks (powered by Google Blockly) to create powerful Forth programs. It's the perfect tool for quickly learning Forth, rapidly prototyping ideas, and sending commands to a StemCube via a serial connection. For autonomous operation, you can embed your finished program directly into the StemCube's firmware to run automatically when the device powers on.

The StemStacks/StemCubes system is engineered to support STEM and Technology educators in developing engaging, hands-on projects. Science teachers can use it to measure and log real-world data—from temperature and humidity to speed and proximity. Technology teachers can challenge students to build active systems by integrating sensors with a host of actuators, including motors (stepper, DC, servo), sound, and LED arrays.

## Table of contents

- [Why StemStacks](#why-stem-stacker)
- [Key features](#key-features)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [How it works](#how-it-works)
- [Usage notes](#usage-notes)
- [Contributing](#contributing)
- [License & contact](#license--contact)

## Why StemStacks

- Low barrier to entry for learning Forth through visual programming.
- Rapidly convert block-based logic into real Forth code.
- Built-in tools to test and send code to devices via serial connections.
- Useful in classrooms, maker spaces, and embedded development where Forth is used.

## Key features

- Visual drag-and-drop programming with custom Blockly blocks
- Dual workspace design:
  - Frame workspace: main program flow
  - Function workspace: reusable functions
- Live Forth code generation from Blockly blocks
- Canvas for visualizing program behavior and execution
- Serial communication support for hardware devices
- Interactive terminal for direct device communication
- Save/load workspace configurations
- Responsive, resizable layout

## Technology stack

- Framework: Astro
- UI library: React
- Visual programming: Google Blockly
- State management: Nanostores
- Styling: Tailwind CSS

## Project structure

- src/
  - components/
    - react/
      - workspace/ — main workspace components
      - Blockly/
        - blocks/ — custom block definitions
        - code-generator/ — Forth code generation logic
        - config/ — Blockly workspace configurations
        - themes/ — custom Blockly themes
  - hooks/ — custom React hooks for workspace management
  - state/ — Nanostores state management
  - layouts/ — page layout components
  - pages/ — Astro page components

## Getting started

Prerequisites
- Node.js (16+ recommended)
- npm or yarn

Clone and run locally:
```bash
git clone https://github.com/Stem-Stacks/stem-stacks.git
cd stem-stacks
npm install
npm run dev
```

Open the local development URL printed by the dev server (commonly http://localhost:4321).

Build for production:
```bash
npm run build
npm run preview
```

## How it works

1. Drag and drop blocks into the Frame or Function workspace.
2. The app generates Forth code automatically from the block layout.
3. View and edit the generated Forth in the code panel.
4. Send code to a connected device via the serial connection or interact using the terminal.
5. Use the Canvas area to visualize program execution and behavior.

## Usage notes

- Workspaces:
  - Frame workspace: arrange main program flow and control blocks.
  - Function workspace: create and reuse subroutines.
- Serial connection:
  - The app exposes controls for connecting to serial ports (e.g., USB-to-serial devices).
  - Use the terminal panel to send/receive raw text or Forth commands.
- Save/load:
  - Save workspace states to files to persist work or share with others.
  - Load previously saved workspaces to continue editing.

## Contributing

Contributions welcome! Suggested workflow:

1. Fork the repository
2. Create a feature branch: git checkout -b feat/your-feature
3. Make changes and add tests where appropriate
4. Open a pull request describing the change and why it’s useful

Guidelines:
- Keep commits focused and descriptive.
- Add or update documentation when behavior changes.
- Report bugs using GitHub Issues with steps to reproduce.

## License & contact
TODO!
- License: (please add the appropriate license file to the repo if not present)
- Contact / Maintainers: Open issues or PRs on the repository for questions and contributions.

## Acknowledgements

- Built with Google Blockly and inspired by visual programming environments for education and embedded development.

If you’d like, I can:
- Add a short usage walkthrough with screenshots or GIFs
- Create a CONTRIBUTING.md and ISSUE template
- Open a PR with these README changes


This site was built using [GitHub Pages](https://pages.github.com/)






