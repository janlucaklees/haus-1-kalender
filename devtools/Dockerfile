# Every tool this repository needs besides Docker and mise: Bun for the app and
# its checks, Chromium to print the calendar, poppler and ImageMagick to compare
# the print with the reference PDF.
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
