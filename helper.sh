#!/usr/bin/env bash

# Stop tracking the generated Vite build output, commit the change, and push it.
gh-remove() {
  git rm -r --cached _vite-out
  git commit -m "Stop tracking Vite build output"
  git push
}

get-url() {
    echo "https://$REPLIT_DEV_DOMAIN"
}
