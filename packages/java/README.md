# gearbox-ui (Java WebJar)

Packages the [Gearbox-UI](https://github.com/daveymason/Gearbox-UI) assets as a
[WebJar](https://www.webjars.org/), so Spring Boot (or any servlet app with a
WebJar resource handler) serves them from `/webjars/gearbox-ui/<version>/`.

## Use

```xml
<!-- pom.xml -->
<dependency>
  <groupId>org.gearboxui</groupId>
  <artifactId>gearbox-ui</artifactId>
  <version>0.1.0</version>
</dependency>
```

```html
<!-- Thymeleaf template -->
<link rel="stylesheet" th:href="@{/webjars/gearbox-ui/0.1.0/gearbox.css}">
<script type="module" th:src="@{/webjars/gearbox-ui/0.1.0/gearbox.js}"></script>
```

## Build

The web assets live under
`src/main/resources/META-INF/resources/webjars/gearbox-ui/<version>/` and are
synced from the repo's `dist/` — they are **not** checked in. From the repo root:

```bash
npm run dist            # build dist/ and sync into every package

# Maven users:
cd packages/java && mvn package

# No Maven? Build the jar with the JDK directly:
cd packages/java && ./build.sh   # → build/gearbox-ui-0.1.0.jar
```

> Thymeleaf fragment wrappers (e.g. `~{gearbox/card :: card}`) are a later
> phase; this release packages the raw assets as a WebJar.
