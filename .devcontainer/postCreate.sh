#!/usr/bin/env bash
set -euo pipefail

activation='eval "$(mise activate bash)"'
if ! grep -qxF "$activation" "$HOME/.bashrc"; then
  printf '%s\n' "$activation" >> "$HOME/.bashrc"
fi
activation='eval "$(mise activate zsh)"'
if ! grep -qxF "$activation" "$HOME/.zshrc"; then
  printf '%s\n' "$activation" >> "$HOME/.zshrc"
fi
