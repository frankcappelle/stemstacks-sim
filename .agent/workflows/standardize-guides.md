---
description: Standardize gadget guides to match the Speaker guide template.
---

# Standardize Guides to Speaker Template

## Goal
Update all gadget guides to match the structure and style of the "Using the Speaker" guide (`speaker/index.mdx`). This ensures consistency in hardware setup, implementation steps, and code examples.

## Template Standard
Based on `speaker/index.mdx`:
1.  **Hardware Setup**: Standardized 3-step process (Locate, Connect, Secure).
2.  **Implementation**: Use `<BlockExample gadget="..." />` component instead of manual images.
3.  **Code / Logic**:
    - Use `forth` code block.
    - Include standard loop exit: `KEY? if init_ports EXIT THEN ( quit loop if key pressed )`.
4.  **Challenge**: Use `<Aside type="tip">` component.

## Execution Steps

### DC Motors
1. [MODIFY] `src/content/docs/guides/dc-motors/dc-motor.mdx`
    - Verify/Update `<BlockExample gadget="dc-motor" />`.
    - Standardize loop exit comment in Forth code.
2. [MODIFY] `src/content/docs/guides/dc-motors/brick-motor.mdx`
    - Verify/Update `<BlockExample gadget="brick-motor" />` (check correct gadget name).
    - Standardize loop exit comment.

### Light Sensor
3. [MODIFY] `src/content/docs/guides/light-sensor/index.mdx`
    - Verify/Update `<BlockExample gadget="light-sensor" />`.
    - Standardize loop exit comment.

### Moisture Sensor
4. [MODIFY] `src/content/docs/guides/moisture-sensor/index.mdx`
    - Verify/Update `<BlockExample gadget="moisture-sensor" />`.
    - Standardize loop exit comment.

### Push Button
5. [MODIFY] `src/content/docs/guides/push-button/push-button.mdx`
    - Confirm `<BlockExample />` usage and Aside challenge.
6. [MODIFY] `src/content/docs/guides/push-button/wait-for-low.mdx`
    - Verify/Update `<BlockExample gadget="push-button" />`.
    - Standardize loop exit comment.

### Radar
7. [MODIFY] `src/content/docs/guides/radar/index.mdx`
    - Verify/Update `<BlockExample gadget="radar" />`.
    - Standardize loop exit comment.

### Remote Socket
8. [MODIFY] `src/content/docs/guides/remote-socket/index.mdx`
    - Verify/Update `<BlockExample gadget="remote-socket" />`.
    - Standardize loop exit comment.

### RFID
9. [MODIFY] `src/content/docs/guides/rfid/index.mdx`
    - Verify/Update `<BlockExample gadget="rfid" />`.
    - Standardize loop exit comment.

### Slide Switch
10. [MODIFY] `src/content/docs/guides/slide-switch/index.mdx`
    - Verify/Update `<BlockExample gadget="slide-switch" />`.
    - Standardize loop exit comment.

### Temperature Probe
11. [MODIFY] `src/content/docs/guides/temperature-probe/index.mdx`
    - Verify/Update `<BlockExample gadget="temperature-probe" />`.
    - Standardize loop exit comment.
