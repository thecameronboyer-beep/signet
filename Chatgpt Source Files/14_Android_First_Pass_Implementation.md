# Android First Pass Implementation

Status: superseded by the React web first pass.

The native Android prototype was a first-pass test and has been retired. The active implementation target is now the Vite + React + TypeScript app at `D:\Signet`, intended to be packaged for Android later with Capacitor.

This file records the first native Android implementation plan and scope for Signet And Seal.

## Project Location

The Android app lives in:

```text
D:\Signet\android
```

The Android package id is:

```text
com.signet.app
```

## Local Android Tooling

The Android tooling for this workspace is configured on the D drive:

```text
Android Studio: D:\Android\Android Studio
Android SDK:    D:\Android\Sdk
AVD Home:       D:\Android\Avd
Gradle cache:   D:\Android\GradleCache
```

Android Studio state is redirected to:

```text
D:\Android\AndroidStudioState
```

The current emulator is:

```text
SignetPixel6
```

The emulator files live in:

```text
D:\Android\Avd\SignetPixel6.avd
```

## Implementation Direction

The first Android pass is a native Android prototype using:

- Kotlin
- Jetpack Compose
- Material 3
- Navigation Compose
- Kotlin serialization
- MVVM-style ViewModel state
- Bundled JSON fixture data

The prototype is local and session-only.

There is no backend, auth, persistence, or realtime messaging in this pass.

Supabase remains the default future backend assumption, but no Supabase code is included yet.

## First-Pass Scope

Included:

- Home dashboard
- `[Seal] Signet And Seal` top logo that returns to Home
- Bottom navigation for Correspondents, Journals, and Quill
- Top menu for Library, Guilds, My Signet, and Settings
- Correspondents drill-down
- Chapter screen with Synopsis and Acts tabs
- Act screen with Scenes
- Scene Dialogue screen
- User-only new message composer
- Manual structured Synopsis editing
- Placeholder screens for Journals, Quill, Library, Guilds, My Signet, and Settings

Not included:

- Backend
- Login/auth
- Persistence
- Realtime messaging
- Full Journal implementation
- Full Quill implementation
- Full Library implementation
- Full Guild implementation
- AI-generated Synopsis updates

## Seeded Fixture

The first fixture includes:

- User: Me
- Correspondent: Example Correspondent
- Chapter: Food
- Acts:
  - Mexican Food
  - Italian Food
  - Desserts
  - Restaurants
- Scenes with seeded Dialogue
- Structured Chapter Synopsis content grouped by Act and Scene

## Session-Only Behavior

Messages added in Dialogue are session-only.

Synopsis edits are session-only.

Restarting the app reloads the bundled JSON fixture and resets changes.

## Verification Expectations

The prototype should verify:

- App launches to Home dashboard
- Logo returns to Home
- Bottom navigation and top menu work
- Correspondents drill-down reaches Dialogue
- User can add a message inside a Scene
- User can edit structured Synopsis fields
- Restart resets session-only changes
- JSON fixture parsing tests pass

## Current Verification Status

Verified in the local workspace:

- Gradle wrapper generated
- JSON fixture parsing tests pass
- Debug APK builds successfully
- Git initialized at `D:\Signet`
- Android Studio installed on `D:\Android\Android Studio`
- Android SDK installed on `D:\Android\Sdk`
- Android Emulator Hypervisor Driver installed and usable
- Pixel 6 AVD created at `D:\Android\Avd\SignetPixel6.avd`
- Emulator boots successfully as `emulator-5554`
- Debug APK installs and launches on the emulator
- Emulator screenshot captured at `D:\Signet\android\screenshots\signet-emulator-home.png`

## Documentation Rule

Any change to this implementation that affects Signet And Seal terminology, hierarchy, layout, or scope should update the relevant source files in the same work.
