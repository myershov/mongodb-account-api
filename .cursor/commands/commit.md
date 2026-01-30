# /commit — CI/CD-Enforced Conventional Commit (Required Scope)

Automatically stage changes, **run CI/CD checks**, and create a Conventional Commit  
with a **mandatory scope**.

Just run:

```bash
/commit
````

---

## What This Command Does

When you run `/commit`, Cursor will:

1. Stage **all modified and new files**
2. Run **CI/CD checks locally (pre-commit)**
3. **Abort commit if any check fails**
4. Analyze the git diff
5. Infer the correct **commit type**
6. Infer the most appropriate **scope**
7. Use `(no-scope)` if no meaningful scope applies
8. Write a clear, imperative **description**
9. Create the git commit **only if all checks pass**

No manual message required.
No failing commits allowed.

---

## Commit Message Format (Strict)

```
<type>(<scope>): <description>
```

⚠️ **Scope is always required**

* If no scope is applicable, use: `no-scope`

Examples:

```
chore(no-scope): update project dependencies
```

---

## Commit Message Rules

* Always include a scope
* Use **lowercase**
* Use **imperative mood**
* No trailing punctuation
* Max **72 characters**

---

## Allowed Commit Types

| Type       | When to Use                         |
| ---------- | ----------------------------------- |
| `feat`     | New feature                         |
| `fix`      | Bug fix                             |
| `perf`     | Performance improvement             |
| `refactor` | Code change without behavior change |
| `test`     | Add or update tests                 |
| `docs`     | Documentation only                  |
| `style`    | Formatting only                     |
| `chore`    | Tooling, config, dependencies       |

**Type priority if multiple apply:**

```
fix > feat > perf > refactor > test > docs > style > chore
```

---

## Scope Guidelines (Mandatory)

Cursor **must choose one**:

### Preferred Scopes

* `auth`
* `ui`
* `api`
* `hooks`
* `store`
* `ci`
* `config`
* `tests`
* `build`

### Fallback Scope

* `no-scope` → only when no meaningful scope exists

❌ Never omit the scope
❌ Never invent unclear scopes
❌ Never use file names as scopes

---

## Description Guidelines

* Start with a verb: add, fix, update, remove, refactor
* Be specific and concise
* Describe *what* changed, not *how*

Examples:

* `add email verification flow`
* `prevent crash when session is null`
* `extract shared button variants`

---

## Required Pre-Commit CI/CD Checks

Cursor **must run and pass all checks before committing**:
Cursor **is allowed to skip manual CI/CD checks if husky is available**

```bash
npm test || npm run test
npm run lint
npm run typecheck
```

> If any command fails:
>
> * Do **not** create a commit
> * Surface the error output clearly
> * Ask for fixes before retrying `/commit`

---

## Examples of Generated Commits

```
feat(auth): add email verification flow
```

```
fix(ci): prevent pipeline failure on missing env vars
```

```
chore(no-scope): update eslint and prettier config
```

```
refactor(ui): extract button variants into shared component
```

---

## Failure Behavior (Strict)

* ❌ Tests fail → **no commit**
* ❌ Lint errors → **no commit**
* ❌ Type errors → **no commit**
* ❌ Missing CI command → **abort commit**

---

## Notes

* Commits must always represent a **green CI state**
* Keep commits small and focused
* Fix failures immediately before retrying `/commit`
* This mirrors CI behavior to avoid broken pushes