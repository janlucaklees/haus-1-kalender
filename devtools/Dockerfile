# What runs in a container: Bun to install the packages and serve the app,
# Chromium to print the calendar, poppler and ImageMagick to compare the print
# with the reference PDF. Format, lint, type check and build come from the Nix
# shell (flake.nix).
FROM oven/bun:1.5.0-debian

RUN apt-get update \
	&& apt-get install --yes --no-install-recommends \
		chromium \
		curl \
		fonts-dejavu-core \
		fonts-liberation \
		imagemagick \
		poppler-utils \
	&& rm -rf /var/lib/apt/lists/*

# Compose runs every container as the host user; this only keeps a plain
# `docker run` of the image from running as root.
USER bun
