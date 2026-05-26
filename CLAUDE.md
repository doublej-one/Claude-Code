# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 언어 지침

모든 결과물과 설명은 반드시 한국어로 작성한다.

## Project Overview

Single-page vanilla HTML/CSS/JS calculator web app. No build tools, frameworks, or dependencies.

## Running the App

Open `calculator/index.html` directly in any browser. No server or build step required.

## Architecture

Everything lives in `calculator/index.html` — styles, markup, and logic are all inline.

**3D Visual Design (CSS)**
- `perspective` + `transform-style: preserve-3d` on `.scene` creates the 3D space.
- Layered `box-shadow` (stacked offset layers) simulates physical thickness on `.calculator`.
- `inset` shadows on `.display` give the recessed screen look.
- Button depth is done with a bottom `box-shadow` that shrinks on `:active` to simulate pressing.
- `body::before`/`body::after` pseudo-elements add ambient colored lighting to the background.

**Display Layout**
The display has two rows:
- `.expression` (`#expression`) — small text above showing the pending formula (e.g. `12 ÷`); updated by `inputOperator()` and `calculate()`.
- `.result` (`#result`) — large text showing `current`; updated exclusively by `updateDisplay()`.

**Calculator Logic (JS)**
Four state variables drive everything:
- `current` — the number currently shown on display
- `previous` — the first operand held after an operator is pressed
- `operator` — the pending operation (`+`, `-`, `*`, `/`)
- `justCalculated` — resets input after `=` so the next digit starts fresh

Key behaviors:
- `toggleSign()` and `percent()` mutate `current` directly and call `updateDisplay()`.
- `calculate()` uses `parseFloat(result.toFixed(10))` to avoid floating-point noise.
- Division by zero produces the string `'Error'`, which propagates through display and blocks further operations via guard checks.
- Chained operations (e.g. `2 + 3 × ...`) call `calculate(true)` before storing the new operator; `chained=true` skips updating `.expression` so the display doesn't flash the intermediate result.

**Button Classes**
`btn-number`, `btn-operator`, `btn-special`, `btn-equals` control color themes. `btn-zero` and `btn-equals` use `grid-column: span 2` to span two columns.

**Mouse-tracking tilt**
`mousemove` on `document` computes normalized offsets from screen center and applies `rotateX`/`rotateY` to `#scene` inline style. `mouseleave` resets to the default `rotateX(8deg) rotateY(-4deg)`.

**Keyboard support**
A single `keydown` listener maps: digit keys, `+ - * /`, `Enter`/`=`, `Escape` (AC), `Backspace` (removes last char or resets to `'0'`). `/` calls `e.preventDefault()` to avoid browser quick-find.
