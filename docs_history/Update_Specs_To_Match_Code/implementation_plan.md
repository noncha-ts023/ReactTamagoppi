# Implementation Plan: Spec Verification and Update

## Goal
Verify that `docs/specs` reflect the current state of the codebase (`src`), especially regarding recent features (Collection Album, Evolution, Poop Function).

## Changes
### Documentation
#### [MODIFY] [master_spec.md](docs/specs/master_spec.md)
- Updated `GameState` interface to include `poops`, `unlockedCharacterIds`, `evolution` fields.
- Updated `Character` interface to include evolution-related fields.
- Added `Poop` interface definition.
- Updated Features section to mention evolution conditions and specific mini-game rewards.
- Added version history entry (v2.1).

## Verification
- Manual verification of `src/types/index.ts`, `src/utils/gameLogic.ts`, and `src/components`.
- Confirmed `master_spec.md` now matches the code logic.
