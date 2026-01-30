# Walkthrough: Spec Update

I have verified the codebase against the specifications and updated `master_spec.md`.

## Changes
I updated `docs/specs/master_spec.md` to capture details that were implemented but missing from the master spec.

### Data Model Updates
- Added `poops` array to `GameState`.
- Added `unlockedCharacterIds` to `GameState` (for Album).
- Added `Evolution` and `EvolutionStage` types to `Character`.

### Feature Detail Updates
- Confirmed and documented specific Cleanliness penalty logic for Poops.
- Confirmed and documented MiniGame rewards (+50 coins, +30 happiness).

## Verification Results
- `src/types/index.ts` matches the new `master_spec.md` Data Model section.
- `src/utils/gameLogic.ts` logic is effectively described in the updated spec.
