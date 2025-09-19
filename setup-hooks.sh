#!/bin/bash
# Script to set up Git hooks for automatic documentation generation

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo "${BLUE}🔧 Setting up Git hooks for automatic documentation generation...${NC}"

# Configure Git to use our custom hooks directory
git config core.hooksPath .githooks

if [ $? -eq 0 ]; then
    echo "${GREEN}✅ Git hooks configured successfully!${NC}"
    echo "${YELLOW}📝 The following hooks are now active:${NC}"
    echo "   - pre-commit: Automatically generates docs when relevant files change"
    echo "   - post-commit: Notifies about documentation updates"
    echo ""
    echo "${BLUE}💡 Next steps:${NC}"
    echo "   1. Make changes to any TypeScript or Svelte files with JSDoc"
    echo "   2. Commit your changes - documentation will auto-update!"
    echo "   3. Use 'npm run docs:serve' to view documentation locally"
    echo ""
    echo "${GREEN}🎉 Setup complete!${NC}"
else
    echo "${RED}❌ Failed to configure Git hooks${NC}"
    exit 1
fi