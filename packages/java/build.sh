#!/usr/bin/env bash
# Builds the Gearbox-UI WebJar without Maven, using the JDK `jar` tool.
# A WebJar is just a jar whose web assets live under
#   META-INF/resources/webjars/<artifact>/<version>/
# and which carries Maven coordinates under META-INF/maven/ so that
# webjars-locator can resolve the version at runtime.
set -euo pipefail

GROUP_ID="org.gearboxui"
ARTIFACT_ID="gearbox-ui"
VERSION="0.1.0"

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RES="$HERE/src/main/resources"
ASSETS="$RES/META-INF/resources/webjars/$ARTIFACT_ID/$VERSION"
OUT="$HERE/build/$ARTIFACT_ID-$VERSION.jar"

if [ ! -d "$ASSETS" ] || [ -z "$(ls -A "$ASSETS" 2>/dev/null)" ]; then
  echo "error: assets not found at $ASSETS" >&2
  echo "       run 'npm run dist' from the repo root first." >&2
  exit 1
fi

# Maven metadata so webjars-locator can find the version.
MAVEN_DIR="$RES/META-INF/maven/$GROUP_ID/$ARTIFACT_ID"
mkdir -p "$MAVEN_DIR"
cat > "$MAVEN_DIR/pom.properties" <<EOF
groupId=$GROUP_ID
artifactId=$ARTIFACT_ID
version=$VERSION
EOF

mkdir -p "$HERE/build"
rm -f "$OUT"
jar --create --file "$OUT" -C "$RES" .

echo "built $OUT"
echo "assets served at /webjars/$ARTIFACT_ID/$VERSION/gearbox.css"
