# Windows setup notes

Set up from github.com/Uniswap/interface (public snapshot). Manual fixes:

1. Removed entries pointing to folders missing from the public repo
   (tools/uniswap-nx, apps/unilens, apps/cli) in package.json / tsconfig.json.
2. Installed with `bun install --ignore-scripts` (pinned Node/Bun patch versions differ).
3. Ran `bun g:prepare` (answer "yes" to the nx sync-failure prompt). The task
   @universe/api:tradingapi:generate fails here, so its output
   (packages/api/src/clients/trading/__generated__) is committed.
4. apps/web/.env.override sets WALLETCONNECT_PROJECT_ID (the code reads this
   name; .env only has WALLET_CONNECT_PROJECT_ID).
5. Run: cd apps/web && bunx nx start web --excludeTaskDependencies  ->  http://localhost:3000
   Tip: export SKIP_DEPS_CHECK=1 hides the "node_modules out of sync" box.
