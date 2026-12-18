#!/bin/bash
# Downloads the technology logos into assets/logos (run from the site folder)
set -e
cd "$(dirname "$0")"
mkdir -p assets/logos
D=https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons
for p in amazonwebservices/amazonwebservices-original apachekafka/apachekafka-original apachespark/apachespark-original argocd/argocd-original azure/azure-original bootstrap/bootstrap-original c/c-original cplusplus/cplusplus-original css3/css3-original docker/docker-original express/express-original git/git-original github/github-original go/go-original googlecloud/googlecloud-original helm/helm-original hibernate/hibernate-original html5/html5-original java/java-original javascript/javascript-original kubernetes/kubernetes-original mongodb/mongodb-original mysql/mysql-original nodejs/nodejs-original postgresql/postgresql-original python/python-original rabbitmq/rabbitmq-original react/react-original sass/sass-original scala/scala-original tailwindcss/tailwindcss-original typescript/typescript-original vitejs/vitejs-original; do
  curl -fsSL "$D/$p.svg" -o "assets/logos/$(basename $p).svg" || echo "skip $p"
done
curl -fsSL https://cdn.simpleicons.org/snowflake/29B5E8 -o assets/logos/si-snowflake.svg || true
curl -fsSL https://cdn.simpleicons.org/databricks/FF3621 -o assets/logos/si-databricks.svg || true
curl -fsSL https://cdn.simpleicons.org/apacheavro/0f6ab4 -o assets/logos/si-apacheavro.svg || true
echo done
