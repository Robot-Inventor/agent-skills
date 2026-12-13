---
name: arktype
description: How to use ArkType, a validation library for TypeScript.
license: MIT
metadata:
    author: Robot-Inventor
---

# ArkType

ArkType is a library that allows you to validate values using a notation very similar to that of TypeScript type definitions.

## Basic usage

```ts
import { type } from "arktype";

const User = type({
    name: "string",
    platform: "'android' | 'ios'",
    email: "string.email",
    score: "number.integer <= 100",
    "versions?": "(number | string)[]",
    details: {
        // nested definitions don't need to be wrapped
        "['devices' | 'apps']": "string[]"
    },
    areWeCoolYet: "boolean = true"
});

// extract the type if needed
type User = typeof User.infer;

const out = User(value);

if (out instanceof type.errors) {
    console.error(out.summary);

    for (const issue of out.issues) {
        console.log(issue.path, issue.code, issue.message);
    }
} else {
    console.log(out.name);
}

// throws an error if the value is invalid.
const user = User.assert(value);

// `.allows()` is a type guard and does not apply morphs or transformations
if (User.allows(value)) {
    console.log("value is correct");
}

const Page = type("<T>", {
    items: "T[]",
    total: "number"
});

const UserPage = Page(User);
```

By default, optional properties do not implicitly allow `undefined` as a value. Use `"+": "reject"` to reject them or `"+": "delete"` to strip them.

In ArkType 3, `ArkErrors` is not an array. Use `out.issues` for indexing and array methods. Each issue's `message` excludes its path; `out.summary` includes paths.

## Optional properties

Optional properties does not implicitly allow `undefined` as a value.

```ts
const User = type({
    // `name` may be absent
    "name?": "string",
    // `value` is required, but may be undefined
    value: "string | undefined",
    // `label` may be absent or explicitly undefined
    "label?": "string | undefined"
});
```

## Constraints

Prefer built-in constraints over `.narrow()`. Use `.narrow()` for custom or cross-field validation.

```ts
// you can add non-standard constraints with `.narrow()`
const Signup = type({
    password: "string >= 8",
    confirmation: "string"
}).narrow(
    (data, ctx) =>
        data.password === data.confirmation ||
        ctx.reject({
            message: "Passwords must match",
            relativePath: ["confirmation"]
        })
);
```

## Builtin keywords and constraints

For example, you can represent a URL-formatted string with `type("string.url")`, and you can morph it into a URL object while performing validation using `type("string.url.parse")`. Some frequently used keywords are shown below:

- `"string.email"`
- `"string.uuid"`
- `"string.url.http"`
- `"string.nonblank"`
- `"string.semver"`
- `"string.trim"`
- `"number.integer"`
- `"1 <= number.integer <= 100"`
- `"1 <= string <= 255"`
- `"number % 2"`
- `"number != 0"`

For all built-in primitives and keywords, refer to the documentation: https://arktype.io/docs/keywords.md

## Custom error messages

Prefer built-in error messages. Use `.describe()`, `.label()`, `.message()` or constraint-specific messages when customization is needed. For more information, refer to the documentation: https://arktype.io/docs/configuration.md

```ts
const User = type({
    name: type.string.atLeastLength(1, "Name is required"),
    email: type("string.email").message("Enter a valid email"),
    age: type("number >= 18").label("Age")
});
```

## Regex

```ts
const User = type({
    birthday: "x/^(?<month>\\d{2})-(?<day>\\d{2})-(?<year>\\d{4})$/"
});

const data = User.assert({ birthday: "05-21-1993" });

// fully type-safe
data.birthday.groups.month; // "05"
data.birthday.groups.day; // "21"
data.birthday.groups.year; // "1993"
```

```ts
import { regex, type } from "arktype";

const Id = type("/^[a-z0-9]+$/");
const CaseInsensitive = type(regex("^abc$", "i"));
```

If you don't need the full features of ArkType and only want to use type-safe regular expressions, you can use ArkRegex.

```ts
import { regex } from "arkregex";

// RegExp-compatible
const semver = regex("^(\\d+)\\.(\\d+)\\.(\\d+)$");
```

## Morphs & JSON

```ts
const Tags = type("string")
    .pipe((s) => s.split(",").map((tag) => tag.trim()))
    .to("string.nonblank[]");

Tags.assert("foo, bar, baz"); // ["foo", "bar", "baz"]
type TagsInput = typeof Tags.inferIn; // string
type TagsOutput = typeof Tags.infer; // string[]

const parseJson = type("string.json.parse").to({
    version: "string.semver"
});

const out = parseJson('{ "version": "2.0.0" }');
```

## Type composition

`.and()` intersects types; `.merge()` replaces conflicting keys.

```ts
const User = type({
    id: "string",
    name: "string"
});

const Admin = User.and({ role: "'admin'" });
const ModifiedUser = User.merge({ id: "number" });

const UserList = User.array();
const NullableUser = User.or("null");

const UserName = User.pick("name");
const WithoutId = User.omit("id");
const UserDraft = User.partial();
```

## Recursive Types

```ts
import { scope } from "arktype";

const userScope = scope({
    User: {
        id: "string",
        friends: "User[]"
    },
    UsersById: {
        "[string]": "User | undefined"
    }
});

const userModule = userScope.export();
const out = userModule.User(value);
```

## Creating validators and types from variables

```ts
// `as const` is required
const allowedValues = ["foo", "bar", "baz"] as const;

const AllowedValue = type.enumerated(...allowedValues);

// "foo" | "bar" | "baz"
type AllowedValue = typeof AllowedValue.infer;
```

## Codecs

```ts
import { codec } from "arktype/codecs";

const BooleanFlag = codec("'yes' | 'no'", "boolean", {
    decode: (s) => s === "yes",
    encode: (b) => (b ? "yes" : "no")
});

BooleanFlag.assert("yes"); // true
BooleanFlag.encode.assert(true); // "yes"
```

## Precompilation

ArkType 3 supports optional ahead-of-time compilation with `@ark/aot`. In precompiled projects:

- Define and compose types using statically resolvable values.
- Do not compose standalone validators at runtime.
- Prefer generics for reusable schema patterns.
- Follow precompiler diagnostics instead of bypassing them.

For more information, refer to the documentation: https://arktype.io/docs/precompile.md

## Standard Schema and JSON Schema

```ts
import { type, fromJsonSchema } from "arktype";

const User = type({
    name: "string",
    age: "number.integer"
});

const jsonSchema = User.toJsonSchema();
const RestoredUser = fromJsonSchema(jsonSchema);
```

ArkType also implements Standard Schema, a common interface shared by validation libraries such as Zod and Valibot that allows ArkType Types to be passed directly to any library accepting Standard Schema-compatible validators.

## References

For APIs or behavior not covered here, consult the official documentation.

- Documentation index: https://arktype.io/llms.txt
- Cheat sheet: https://arktype.io/docs/cheat-sheet.md
- Type API: https://arktype.io/docs/type-api.md
- Upgrading from 2.x: https://arktype.io/docs/upgrading.md
- Migrating from other validators: https://arktype.io/docs/migrating.md
