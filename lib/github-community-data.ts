const githubApiBase = "https://api.github.com"
const githubRevalidateSeconds = 3600

const repositoryCatalog = [
  {
    slug: "open-im-server",
    name: "Open-IM-Server",
    description: "OpenIMSDK 服务端，基于 Go 语言开发的高性能即时通讯服务",
    fallback: { stars: 16522, forks: 2929, language: "Go" },
  },
  {
    slug: "openim-sdk-core",
    name: "Open-IM-SDK-Core",
    description: "OpenIMSDK 核心 SDK，提供跨平台的即时通讯能力",
    fallback: { stars: 496, forks: 425, language: "Go" },
  },
  {
    slug: "open-im-sdk-ios",
    name: "Open-IM-SDK-iOS",
    description: "iOS 平台原生 SDK，支持 Swift 和 Objective-C",
    fallback: { stars: 171, forks: 153, language: "Objective-C" },
  },
  {
    slug: "open-im-sdk-android",
    name: "Open-IM-SDK-Android",
    description: "Android 平台原生 SDK，支持 Java 和 Kotlin",
    fallback: { stars: 246, forks: 174, language: "Java" },
  },
  {
    slug: "open-im-sdk-web",
    name: "Open-IM-SDK-Web",
    description: "Web 端 SDK，支持所有现代浏览器",
    fallback: { stars: 113, forks: 101, language: "TypeScript" },
  },
  {
    slug: "open-im-sdk-flutter",
    name: "Open-IM-SDK-Flutter",
    description: "Flutter 跨平台 SDK，一套代码多端运行",
    fallback: { stars: 402, forks: 263, language: "Dart" },
  },
] as const

type GithubRepositoryResponse = {
  stargazers_count: number
  forks_count: number
  language: string | null
  html_url: string
}

type GithubOrganizationResponse = {
  followers: number
}

export type CommunityRepository = {
  name: string
  description: string
  language: string
  href: string
  stars: number
  forks: number
}

export type CommunityGithubData = {
  repositories: CommunityRepository[]
  stats: readonly {
    label: string
    value: number
  }[]
}

function githubHeaders() {
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "OpenIM-Website",
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  }
}

async function fetchGithubJson<T>(path: string): Promise<T> {
  const response = await fetch(`${githubApiBase}${path}`, {
    headers: githubHeaders(),
    next: { revalidate: githubRevalidateSeconds },
    signal: AbortSignal.timeout(8000),
  })

  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
  return response.json() as Promise<T>
}

async function fetchRepository(repository: (typeof repositoryCatalog)[number]): Promise<CommunityRepository> {
  try {
    const data = await fetchGithubJson<GithubRepositoryResponse>(`/repos/openimsdk/${repository.slug}`)
    return {
      name: repository.name,
      description: repository.description,
      language: data.language ?? repository.fallback.language,
      href: data.html_url,
      stars: data.stargazers_count,
      forks: data.forks_count,
    }
  } catch {
    return {
      name: repository.name,
      description: repository.description,
      language: repository.fallback.language,
      href: `https://github.com/openimsdk/${repository.slug}`,
      stars: repository.fallback.stars,
      forks: repository.fallback.forks,
    }
  }
}

async function fetchContributorCount() {
  try {
    const response = await fetch(`${githubApiBase}/repos/openimsdk/open-im-server/contributors?per_page=1&anon=true`, {
      headers: githubHeaders(),
      next: { revalidate: githubRevalidateSeconds },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)

    const contributors = await response.json() as unknown[]
    const lastPage = response.headers.get("link")?.match(/[?&]page=(\d+)>; rel="last"/)?.[1]
    return lastPage ? Number(lastPage) : contributors.length
  } catch {
    return 200
  }
}

export async function getCommunityGithubData(): Promise<CommunityGithubData> {
  const [repositories, organization, contributors] = await Promise.all([
    Promise.all(repositoryCatalog.map(fetchRepository)),
    fetchGithubJson<GithubOrganizationResponse>("/orgs/openimsdk").catch(() => ({ followers: 2348 })),
    fetchContributorCount(),
  ])

  const server = repositories[0]

  return {
    repositories,
    stats: [
      { label: "GitHub Stars", value: server.stars },
      { label: "Forks", value: server.forks },
      { label: "贡献者", value: contributors },
      { label: "GitHub 关注者", value: organization.followers },
    ],
  }
}
