FROM denoland/deno:alpine
ENV PORT=8080

# The port that your application listens to.
EXPOSE ${PORT}

WORKDIR /app

# Prefer not to run as root.
USER deno

# Cache the dependencies as a layer (the following two instructions) if we had imports
# COPY deps.ts .
# RUN deno cache deps.ts

# These steps will be re-run upon each file change in your working directory:
COPY . .

# Compile the main app so that it doesn't need to be compiled each startup/entry.
# RUN deno cache main.js

CMD ["task", "start"]
