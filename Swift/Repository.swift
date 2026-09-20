import Foundation

/// A model representing a GitHub repository.
///
/// Conforms to `Codable` so it can be decoded from GitHub's JSON API responses,
/// and to `Identifiable` so it can be used directly in SwiftUI `List` and `ForEach`.
struct Repository: Codable, Identifiable {
    /// The repository's unique identifier.
    let id: Int

    /// The repository's name.
    let name: String

    /// The primary programming language, if one is reported.
    let language: String?

    /// The repository's description, if provided.
    let description: String?

    /// The number of users who have starred the repository.
    ///
    /// The GitHub JSON key is `stargazers_count`, mapped here via `CodingKeys`.
    let stargazersCount: Int

    private enum CodingKeys: String, CodingKey {
        case id
        case name
        case language
        case description
        case stargazersCount = "stargazers_count"
    }
}
