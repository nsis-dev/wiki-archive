# Linguist

## Description

This library is used on GitHub.com to detect blob languages, ignore binary or vendored files, suppress generated files in diffs, and generate language breakdown graphs.

## Usage

Install the gem:

`$ gem install github-linguist`

Then use it in your application:

```text
require 'rugged'
require 'linguist'

repo = Rugged::Repository.new('.')
project = Linguist::Repository.new(repo, repo.head.target_id)
project.language       #=> "Ruby"
project.languages      #=> { "Ruby" => 119387 }
```

These stats are also printed out by the `linguist` executable. You can use the `--breakdown flag`, and the binary will also output the breakdown of files by language.

You can try running `linguist` on the root directory in this repository itself:

```text
$ bundle exec linguist --breakdown

100.00% Ruby

Ruby:
Gemfile
Rakefile
bin/linguist
github-linguist.gemspec
lib/linguist.rb
…
```

### Troubleshooting

See [Troubleshooting](https://github.com/github/linguist#troubleshooting) on GitHub

## Links

- [GitHub](https://github.com/github/linguist)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Linguist) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Linguist)
