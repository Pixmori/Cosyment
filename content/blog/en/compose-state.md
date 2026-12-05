---
title: "A Practical Guide to State in Jetpack Compose"
description: "A practical way to decide where Compose state belongs, how to expose UI state from a ViewModel, and when to use remember, derivedStateOf, and effects."
date: "2026-12-05"
category: "Android Engineering"
tags: ["Android", "Kotlin", "Jetpack Compose", "Architecture"]
readingTime: "8 min read"
featured: true
---
Jetpack Compose makes UI declarative: the screen is a function of state. The hard part is not writing a `@Composable` function. It is deciding **which state belongs where**, who owns it, and how it changes.

A useful starting point is to classify state by its lifetime and responsibility.

## 1. Keep temporary UI state close to the UI

State that exists only to control a small piece of presentation usually belongs in the composable that uses it.

```kotlin
@Composable
fun PasswordField() {
    var passwordVisible by rememberSaveable {
        mutableStateOf(false)
    }

    // Render the field using passwordVisible.
}
```

Examples include whether a password is visible, whether a small menu is expanded, or which tab is selected when that selection does not need to survive outside the screen.

Use `remember` when the value only needs to survive recomposition. Use `rememberSaveable` when it should also survive activity recreation and can be stored in a saved-state Bundle.

Do not move every boolean into a ViewModel. That adds indirection without adding meaningful ownership.

## 2. Hoist state when multiple parts need to coordinate

When sibling composables need the same value, move ownership to their closest common parent and pass the value down with callbacks.

```kotlin
@Composable
fun SearchPanel() {
    var query by rememberSaveable { mutableStateOf("") }

    SearchInput(
        value = query,
        onValueChange = { query = it }
    )
    SearchSummary(query = query)
}
```

This is state hoisting. The child receives state and reports events; it does not secretly own the shared source of truth.

A good API is explicit:

- State flows down.
- Events flow up.
- The owner decides how an event changes state.

This makes composables easier to preview, test, reuse, and reason about.

## 3. Put screen-level business state in a ViewModel

If state is tied to business rules, repository data, or work that should survive configuration changes, a ViewModel is usually the right owner.

Expose an immutable UI state instead of many unrelated mutable properties.

```kotlin
data class ProfileUiState(
    val isLoading: Boolean = false,
    val displayName: String = "",
    val errorMessage: String? = null
)

class ProfileViewModel(
    private val repository: ProfileRepository
) : ViewModel() {
    private val _uiState = MutableStateFlow(ProfileUiState())
    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()
}
```

The UI collects the state with lifecycle awareness:

```kotlin
@Composable
fun ProfileRoute(viewModel: ProfileViewModel) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    ProfileScreen(
        state = uiState,
        onRetry = viewModel::retry
    )
}
```

Keep the route responsible for connecting state to the screen. Keep the screen itself focused on rendering and user events.

## 4. Derive values instead of storing duplicates

If a value can be calculated from existing state, prefer deriving it.

For example, a button's enabled state can be calculated from a form model. Storing both the form and a separately mutable `isSubmitEnabled` creates two sources of truth that can drift apart.

For expensive calculations based on frequently changing Compose state, `derivedStateOf` can reduce unnecessary recompositions:

```kotlin
val showScrollToTop by remember {
    derivedStateOf { listState.firstVisibleItemIndex > 0 }
}
```

Do not wrap every expression in `derivedStateOf`. It has its own overhead and is most useful when the derived value changes less often than its inputs.

## 5. Use effects only to connect Compose to the outside world

Composable functions should remain side-effect free. Use effect APIs when work must happen in response to composition or a change in a key.

- `LaunchedEffect(key)` runs a coroutine tied to the composable's lifecycle and restarts when its key changes.
- `DisposableEffect(key)` is useful when registering a listener that must be removed.
- `SideEffect` publishes Compose state to a non-Compose object after a successful recomposition.
- `rememberCoroutineScope()` provides a scope for launching work from user interactions.

A common mistake is using `LaunchedEffect(Unit)` as a general event bus. One-off navigation, snackbars, and other UI events need a deliberate delivery strategy so they are not replayed unexpectedly after recreation.

## A simple decision checklist

Before adding a state variable, ask:

1. Is it only presentation state for one component? Keep it local.
2. Do several composables need to share it? Hoist it to their closest common owner.
3. Does it represent screen business state or repository data? Put ownership in a ViewModel or domain layer.
4. Can it be calculated from existing state? Derive it instead of storing a duplicate.
5. Does it trigger work outside composition? Use the appropriate effect or event handler.

The goal is not to minimize the number of state variables. It is to make ownership obvious. When each value has one clear owner and a predictable update path, Compose screens become much easier to maintain.
