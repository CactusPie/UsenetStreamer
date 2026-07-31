$ErrorActionPreference = 'Stop'

$image = 'cactuspie/usenet-streamer:latest'

docker build --platform 'linux/amd64' -t $image .
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}

docker push $image
if ($LASTEXITCODE -ne 0) {
    exit $LASTEXITCODE
}
