import SwiftUI

/// A SwiftUI view that decodes the sample repository JSON into `[Repository]`
/// and displays each repository in a `List`.
struct RepositoryListView: View {
    /// The repositories decoded from the sample JSON.
    private let repositories: [Repository] = RepositoryListView.decodeSampleRepositories()

    var body: some View {
        NavigationView {
            List(repositories) { repository in
                VStack(alignment: .leading, spacing: 4) {
                    // Name and star count on one line.
                    HStack {
                        Text(repository.name)
                            .font(.headline)
                        Spacer()
                        HStack(spacing: 2) {
                            Image(systemName: "star.fill")
                                .foregroundColor(.yellow)
                            Text("\(repository.stargazersCount)")
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }
                    }

                    // Language, falling back gracefully when absent.
                    Text(repository.language ?? "Unknown language")
                        .font(.subheadline)
                        .foregroundColor(.secondary)

                    // Description, falling back gracefully when absent.
                    Text(repository.description ?? "No description provided.")
                        .font(.body)
                }
                .padding(.vertical, 4)
            }
            .navigationTitle("Repositories")
        }
    }

    /// Decodes the sample JSON payload into an array of `Repository` values.
    ///
    /// Returns an empty array if decoding fails, so the view never crashes on
    /// malformed input.
    private static func decodeSampleRepositories() -> [Repository] {
        let json = """
        [
          {
            "id": 1,
            "name": "AwesomeProject",
            "language": "Swift",
            "description": "An awesome Swift project.",
            "stargazers_count": 42
          },
          {
            "id": 2,
            "name": "MissingLanguage",
            "description": "No language provided.",
            "stargazers_count": 10
          },
          {
            "id": 3,
            "name": "NoDescription",
            "language": "Objective-C",
            "stargazers_count": 15
          }
        ]
        """

        guard let data = json.data(using: .utf8) else { return [] }

        do {
            return try JSONDecoder().decode([Repository].self, from: data)
        } catch {
            print("Failed to decode repositories: \(error)")
            return []
        }
    }
}

#if DEBUG
struct RepositoryListView_Previews: PreviewProvider {
    static var previews: some View {
        RepositoryListView()
    }
}
#endif
