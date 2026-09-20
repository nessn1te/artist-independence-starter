# Swift — GitHub Repository Model

A small SwiftUI exercise that models a GitHub repository and renders sample data in a `List`.

## Files

- **`Repository.swift`** — a `Repository` struct conforming to `Codable` and `Identifiable`.
  Properties: `id` (`Int`), `name` (`String`), `language` (`String?`), `description` (`String?`),
  and `stargazersCount` (`Int`, decoded from the JSON key `stargazers_count`).
- **`RepositoryListView.swift`** — a SwiftUI view that decodes the sample JSON into
  `[Repository]` and displays each repository's name, star count, language, and description in a `List`.

## Running

These files target Apple platforms (SwiftUI). Add them to an iOS or macOS app target in
Xcode and set `RepositoryListView` as the root view, e.g.:

```swift
@main
struct RepositoryApp: App {
    var body: some Scene {
        WindowGroup {
            RepositoryListView()
        }
    }
}
```
