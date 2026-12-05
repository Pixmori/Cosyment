---
title: "Jetpack Compose 状态管理实用指南"
description: "从状态生命周期、状态提升到 ViewModel、derivedStateOf 与 Effect，梳理 Compose 页面中状态应该放在哪里。"
date: "2026-12-05"
category: "Android 工程实践"
tags: ["Android", "Kotlin", "Jetpack Compose", "架构设计"]
readingTime: "约 8 分钟"
featured: true
---
Jetpack Compose 使用声明式 UI：界面是状态的函数。真正需要思考的并不是如何写一个 `@Composable`，而是**状态应该由谁持有、放在哪里，以及如何更新**。

一个实用的起点，是按照状态的生命周期和职责进行分类。

## 1. 临时 UI 状态尽量靠近使用它的组件

如果状态只用于控制一小块 UI 展示，通常放在直接使用它的 composable 中即可。

```kotlin
@Composable
fun PasswordField() {
    var passwordVisible by rememberSaveable {
        mutableStateOf(false)
    }

    // 根据 passwordVisible 展示输入框。
}
```

例如密码是否可见、小菜单是否展开，或者不需要离开当前页面继续保留的 Tab 选择。

当状态只需要跨越重组保留时，可以使用 `remember`；如果还需要在 Activity 重建后恢复，并且值能够保存到 Bundle，则考虑 `rememberSaveable`。

不要把每一个布尔值都放进 ViewModel。没有明确的状态所有权需求时，这只会增加间接层。

## 2. 多个组件需要协同时，提升状态

当多个兄弟组件需要使用同一个值，可以把状态移动到它们最近的共同父组件，并通过参数和回调传递。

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

这就是状态提升（State Hoisting）。子组件接收状态并报告事件，不应该在内部偷偷维护另一份共享数据。

一个清晰的组件 API 通常遵循：

- 状态向下传递。
- 事件向上传递。
- 状态所有者决定事件如何改变状态。

这样 composable 更容易预览、测试、复用和维护。

## 3. 页面级业务状态交给 ViewModel

如果状态与业务规则、Repository 数据或需要跨配置变更保留的工作有关，ViewModel 通常是合适的所有者。

建议暴露一个不可变的 UI State，而不是散落很多互不关联的可变属性。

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

UI 使用生命周期感知的方式收集状态：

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

让 Route 负责连接状态和页面，让 Screen 尽量专注于渲染与用户事件。

## 4. 能从现有状态推导的值，不要重复存储

如果一个值可以由已有状态计算出来，优先考虑直接推导。

例如提交按钮是否可用，可以由表单模型计算。如果同时保存表单和一个独立可变的 `isSubmitEnabled`，就会出现两个数据源，后续可能不一致。

对于依赖频繁变化的 Compose 状态、且计算结果变化频率更低的昂贵计算，可以考虑 `derivedStateOf`：

```kotlin
val showScrollToTop by remember {
    derivedStateOf { listState.firstVisibleItemIndex > 0 }
}
```

不要把每个表达式都包进 `derivedStateOf`。它本身也有开销，适合用于输入变化频繁、派生结果变化相对较少的场景。

## 5. 使用 Effect 连接 Compose 与外部世界

Composable 函数应该尽量保持无副作用。当工作需要响应组合过程或某个 Key 的变化时，再选择合适的 Effect API。

- `LaunchedEffect(key)`：启动与 composable 生命周期绑定的协程，Key 变化时重新执行。
- `DisposableEffect(key)`：适合注册监听器，并在离开或 Key 变化时清理。
- `SideEffect`：在成功重组后，将 Compose 状态同步给非 Compose 对象。
- `rememberCoroutineScope()`：适合在用户交互回调中启动协程。

一个常见误区是把 `LaunchedEffect(Unit)` 当成通用事件总线。导航、Snackbar 等一次性 UI 事件需要明确的交付策略，避免页面重建后意外重复执行。

## 一个简单的决策清单

添加状态变量之前，可以先问自己：

1. 它只是某个组件的展示状态吗？放在组件内部。
2. 多个 composable 需要共享它吗？提升到最近的共同所有者。
3. 它代表页面业务状态或 Repository 数据吗？放到 ViewModel 或领域层。
4. 它能从已有状态计算出来吗？优先推导，避免重复存储。
5. 它是否需要触发组合之外的工作？选择合适的 Effect 或事件处理方式。

目标不是让状态变量越少越好，而是让每个状态的所有权足够明确。当每个值都有清晰的所有者和可预测的更新路径，Compose 页面就会更容易维护。
