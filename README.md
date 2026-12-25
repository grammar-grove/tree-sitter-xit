# tree-sitter-xit

[![CI](https://github.com/grammar-grove/tree-sitter-xit/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-xit/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for [x]it!, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [synaptiko/tree-sitter-xit](https://github.com/synaptiko/tree-sitter-xit) and detached from its fork network. Upstream changes are
merged in by hand; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Limitations

- A due date with an impossible month or day (`-> 2022-13-01`) is a `due_date` over its valid leading part (`-> 2022`):
  the lexer cannot look past the end of a token.
- A priority preceded by more than one space (`[ ]  ! text`) is text. Changing it would change the tree of files that
  parse today.
- Lines the specification does not allow are errors: `[]`, `[*]`, a checkbox with no space after it, a continuation
  indented by fewer than four spaces.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
