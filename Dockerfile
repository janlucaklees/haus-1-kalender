# Only for development and tests. What ships is the static page in dist/, which
# GitHub Pages serves. The checkout is mounted into the containers.
FROM oven/bun:1.5.0-debian AS base
WORKDIR /app
ENV HOME=/tmp

# The browser that prints the calendar, and the tools that compare two PDFs.
FROM base AS print
RUN apt-get update \
	&& apt-get install --yes --no-install-recommends \
		chromium \
		curl \
		fonts-dejavu-core \
		fonts-liberation \
		imagemagick \
		poppler-utils \
	&& rm -rf /var/lib/apt/lists/*
USER bun

FROM base AS dev
EXPOSE 5173
HEALTHCHECK --interval=10s --timeout=3s --start-period=20s --start-interval=1s \
	CMD ["bun", "-e", "if (!(await fetch('http://localhost:5173/haus-1-kalender/')).ok) process.exit(1)"]
USER bun
CMD ["bun", "--bun", "vite", "--host", "0.0.0.0", "--strictPort"]
